'use client';

import { useTheme } from '@/hooks';
import { Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

export const ThemeToggle = () => {
  const { isDark, mounted, toggleTheme } = useTheme();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      className="w-14 h-14 rounded-full flex items-center justify-center bg-gray-800 dark:bg-gray-200 border-2 border-gray-700 dark:border-gray-300 text-yellow-500 dark:text-gray-800 hover:bg-orange-600 dark:hover:bg-orange-400 transition-all duration-300 transform hover:scale-110"
      aria-label={isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
      title={isDark ? 'Modo claro' : 'Modo escuro'}
    >
      {isDark ? <Sun size={24} /> : <Moon size={24} />}
    </button>
  );
};
