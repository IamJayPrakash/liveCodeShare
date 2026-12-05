/**
 * @jest-environment node
 */
import { GET as getLlmsTxt } from '@/app/llms.txt/route';
import { GET as getLlmsFullTxt } from '@/app/llms-full.txt/route';

describe('LLM documentation routes', () => {
  it('serves /llms.txt as plain text with core sections', async () => {
    const res = getLlmsTxt();
    const body = await res.text();

    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toContain('text/plain');
    expect(body).toContain('# LiveCodeShare');
    expect(body).toContain('/llms-full.txt');
    expect(body).toContain('/api/execute');
  });

  it('serves /llms-full.txt with API schemas and Socket.IO contract', async () => {
    const res = getLlmsFullTxt();
    const body = await res.text();

    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toContain('text/plain');
    expect(body).toContain('POST /api/execute');
    expect(body).toContain('join-room');
    expect(body).toContain('create_collaboration_room');
  });
});
