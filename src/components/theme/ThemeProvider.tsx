'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { ReactNode } from 'react';

interface ThemeProviderValue {
  theme: string;
  setTheme: (theme: string) => void;
}

const ThemeProviderContext = createContext<ThemeProviderValue>({
  theme: 'system',
  setTheme: () => {},
});

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: string;
  storageKey?: string;
  [key: string]: unknown;
}

export function ThemeProvider({
  children,
  defaultTheme = 'dark',
  storageKey = 'livecode-theme',
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<string>(defaultTheme);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setTheme(saved);
    }
  }, [storageKey]);

  useEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (currentTheme: string) => {
      root.classList.remove('light', 'dark');
      const resolved =
        currentTheme === 'system'
          ? mediaQuery.matches
            ? 'dark'
            : 'light'
          : currentTheme;
      root.classList.add(resolved);
      root.style.colorScheme = resolved;
    };

    applyTheme(theme);

    if (theme === 'system') {
      const handleChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  const value: ThemeProviderValue = {
    theme,
    setTheme: (nextTheme: string) => {
      localStorage.setItem(storageKey, nextTheme);
      setTheme(nextTheme);
    },
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
