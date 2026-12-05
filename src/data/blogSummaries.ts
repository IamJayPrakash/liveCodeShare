export interface BlogSummary {
  id: string;
  title: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  date: string;
  author: string;
  image?: string;
}

export const blogSummaries: BlogSummary[] = [
  {
    id: 'js-advanced-interview-2026',
    title: '20+ Advanced JavaScript Interview Questions (2026)',
    excerpt:
      'Crack your Senior Developer interview. Deep dive into Event Loop, Coercion, Closures, and Async patterns.',
    tags: ['JavaScript', 'Interview', 'Senior'],
    readTime: '20 min read',
    date: 'Jan 28, 2026',
    author: 'Senior Architect',
    image: 'bg-gradient-to-br from-zinc-800 to-zinc-950',
  },
  {
    id: 'python-oops-mastery',
    title: 'Python OOPs: From Basics to Meta-Classes',
    excerpt:
      'Understanding MRO, Dunder methods, and Decorators in Python Object-Oriented Programming.',
    tags: ['Python', 'OOP', 'Backend'],
    readTime: '15 min read',
    date: 'Jan 25, 2026',
    author: 'Py Guru',
    image: 'bg-gradient-to-br from-zinc-700 to-zinc-950',
  },
  {
    id: 'java-concurrency-multithreading',
    title: 'Java Concurrency & Multithreading Guide',
    excerpt: 'Mastering Threads, Locks, and the Fork/Join Framework in Java.',
    tags: ['Java', 'Multithreading', 'Backend'],
    readTime: '25 min read',
    date: 'Jan 22, 2026',
    author: 'Backend Lead',
    image: 'bg-gradient-to-br from-zinc-800 to-zinc-900',
  },
  {
    id: 'cpp-memory-management',
    title: 'C++ Memory Management & Pointers',
    excerpt: 'Smart Pointers, RAII, and avoiding Memory Leaks in Modern C++.',
    tags: ['C++', 'System', 'Performance'],
    readTime: '20 min read',
    date: 'Jan 20, 2026',
    author: 'Systems Eng',
    image: 'bg-gradient-to-br from-zinc-700 to-zinc-900',
  },
  {
    id: 'react-hooks-cheatsheet',
    title: 'React Hooks: The Ultimate Cheatsheet',
    excerpt:
      'Stop guessing dependency arrays. A rapid guide to useEffect, useMemo, useCallback, and more.',
    tags: ['React', 'Hooks', 'Cheatsheet'],
    readTime: '15 min read',
    date: 'Jan 18, 2026',
    author: 'Frontend Ninja',
    image: 'bg-gradient-to-br from-zinc-800 to-zinc-950',
  },
  {
    id: 'vscode-shortcuts',
    title: 'Mastering VS Code Shortcuts',
    excerpt:
      'Boost your productivity with these essential VS Code shortcuts that every developer should know.',
    tags: ['Productivity', 'VS Code', 'Shortcuts'],
    readTime: '10 min read',
    date: 'Jan 15, 2026',
    author: 'LiveCode Team',
    image: 'bg-gradient-to-br from-zinc-700 to-zinc-950',
  },
];
