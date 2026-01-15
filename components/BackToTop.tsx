'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed right-8 bottom-32 z-50 w-12 h-12 rounded-full flex items-center justify-center bg-orange-600 text-white hover:bg-orange-500 transition-all duration-300 shadow-lg hover:shadow-orange-500/40 transform hover:-translate-y-1"
      aria-label="Voltar ao topo"
    >
      <ArrowUp size={20} />
    </button>
  );
};
