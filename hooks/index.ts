import { useEffect, useRef, useState } from 'react';

interface UseIntersectionOptions {
  threshold?: number | number[];
  rootMargin?: string;
}

export const useIntersection = (options?: UseIntersectionOptions) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, ...options });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [options]);

  return { ref, isVisible };
};

export const useTheme = () => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Checar preferência salva ou sistema
    const saved = localStorage.getItem('theme-mode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldDark = saved ? saved === 'dark' : prefersDark;

    setIsDark(shouldDark);
    applyTheme(shouldDark);
  }, []);

  const applyTheme = (dark: boolean) => {
    const html = document.documentElement;

    // Toggle Tailwind dark mode class
    if (dark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    if (dark) {
      html.style.colorScheme = 'dark';
      html.style.backgroundColor = '#050505';
      document.body.style.backgroundColor = '#050505';
      document.body.style.color = '#ffffff';
    } else {
      html.style.colorScheme = 'light';
      html.style.backgroundColor = '#ffffff';
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#1a1a1a';
    }
    localStorage.setItem('theme-mode', dark ? 'dark' : 'light');
  };

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    applyTheme(newDark);
  };

  return { isDark, mounted, toggleTheme };
};

export const useFormRateLimit = (delayMs: number = 3000) => {
  const [isLoading, setIsLoading] = useState(false);
  const lastSubmitTime = useRef<number>(0);

  const canSubmit = () => {
    const now = Date.now();
    return now - lastSubmitTime.current >= delayMs;
  };

  const submit = async <T,>(callback: () => Promise<T>): Promise<T | null> => {
    if (!canSubmit() || isLoading) {
      throw new Error(`Por favor, aguarde ${delayMs / 1000} segundos antes de enviar novamente`);
    }

    setIsLoading(true);
    lastSubmitTime.current = Date.now();

    try {
      const result = await callback();
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, canSubmit, submit };
};
