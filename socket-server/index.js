/**
 * LiveCodeShare - WebSocket Server
 *
 * Real-time collaboration server for the LiveCodeShare platform.
 * Handles WebSocket connections, room management, and message broadcasting.
 */

import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const ROOM_ID_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;
const MAX_CODE_LENGTH = 200_000;
const ALLOWED_LANGUAGES = new Set([
  'javascript',
  'typescript',
  'python',
  'java',
  'cpp',
  'c',
  'csharp',
  'go',
  'rust',
  'php',
  'ruby',
  'swift',
  'kotlin',
  'scala',
  'r',
]);

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
      .map((o) => o.trim())
      .filter(Boolean)
  : null;

const corsOrigin = allowedOrigins && allowedOrigins.length > 0 ? allowedOrigins : '*';

// ===== EXPRESS APP SETUP =====
const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(cors({ origin: corsOrigin }));

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    activeRooms: roomUsers.size,
    totalConnections: io.engine.clientsCount,
  });
});

// ===== HTTP & SOCKET.IO SERVER SETUP =====
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: corsOrigin,
    methods: ['GET', 'POST'],
  },
  pingTimeout: 60000,
  pingInterval: 25000,
  maxHttpBufferSize: 1e6,
  transports: ['websocket', 'polling'],
  httpCompression: true,
  perMessageDeflate: {
    threshold: 1024,
  },
});

// ===== STATE MANAGEMENT (Map avoids prototype pollution) =====
/** @type {Map<string, Set<string>>} */
const roomUsers = new Map();

/** @type {Map<string, {code: string, language: string}>} */
const roomState = new Map();

/** @type {Map<string, NodeJS.Timeout>} */
const roomCleanupTimers = new Map();

const ROOM_CLEANUP_DELAY = 10000;

function isValidRoomId(roomId) {
  return typeof roomId === 'string' && ROOM_ID_PATTERN.test(roomId);
}

function scheduleRoomCleanup(roomId) {
  const existingTimer = roomCleanupTimers.get(roomId);
  if (existingTimer) {
    clearTimeout(existingTimer);
  }
  const timer = setTimeout(() => {
    const users = roomUsers.get(roomId);
    if (users && users.size === 0) {
      roomUsers.delete(roomId);
      roomState.delete(roomId);
      roomCleanupTimers.delete(roomId);
      console.log(`Room ${roomId} cleaned up (inactive)`);
    }
  }, ROOM_CLEANUP_DELAY);
  roomCleanupTimers.set(roomId, timer);
}

// ===== SOCKET EVENT HANDLERS =====
io.on('connection', (socket) => {
  console.log('User connected', socket.id);

  socket.on('join-room', (roomId) => {
    if (!isValidRoomId(roomId)) return;

    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);

    const pendingTimer = roomCleanupTimers.get(roomId);
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      roomCleanupTimers.delete(roomId);
      console.log(`Room ${roomId} cleanup cancelled (user joined)`);
    }

    let users = roomUsers.get(roomId);
    if (!users) {
      users = new Set();
      roomUsers.set(roomId, users);
      if (!roomState.has(roomId)) {
        roomState.set(roomId, { code: '', language: 'javascript' });
      }
    }

    users.add(socket.id);

    socket.emit('room-state', roomState.get(roomId));
    socket.to(roomId).emit('user-joined', { userId: socket.id });
    io.to(roomId).emit('user-count', users.size);
  });

  socket.on('leave-room', (roomId) => {
    if (!isValidRoomId(roomId)) return;

    socket.leave(roomId);
    console.log(`User ${socket.id} left room ${roomId}`);

    const users = roomUsers.get(roomId);
    if (users) {
      users.delete(socket.id);
      socket.to(roomId).emit('user-left', socket.id);
      io.to(roomId).emit('user-count', users.size);

      if (users.size === 0) {
        console.log(`Room ${roomId} is empty. Scheduling cleanup in ${ROOM_CLEANUP_DELAY}ms...`);
        scheduleRoomCleanup(roomId);
      }
    }
  });

  socket.on('code-change', (payload) => {
    if (!payload || typeof payload !== 'object') return;
    const { roomId, code } = payload;
    if (!isValidRoomId(roomId) || typeof code !== 'string' || code.length > MAX_CODE_LENGTH) {
      return;
    }

    const state = roomState.get(roomId);
    if (state) {
      state.code = code;
    }

    socket.to(roomId).emit('code-update', code);
  });

  socket.on('language-change', (payload) => {
    if (!payload || typeof payload !== 'object') return;
    const { roomId, language } = payload;
    if (!isValidRoomId(roomId) || typeof language !== 'string' || !ALLOWED_LANGUAGES.has(language)) {
      return;
    }

    const state = roomState.get(roomId);
    if (state) {
      state.language = language;
    }

    socket.to(roomId).emit('language-update', language);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected', socket.id);

    for (const [roomId, users] of roomUsers.entries()) {
      if (users.has(socket.id)) {
        users.delete(socket.id);
        socket.to(roomId).emit('user-left', socket.id);
        io.to(roomId).emit('user-count', users.size);

        if (users.size === 0) {
          console.log(`Room ${roomId} is empty. Scheduling cleanup in ${ROOM_CLEANUP_DELAY}ms...`);
          scheduleRoomCleanup(roomId);
        }
      }
    }
  });

  socket.on('error', (error) => {
    console.error(`Socket error for ${socket.id}:`, error);
  });
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Socket server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

export default app;
