'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/hooks';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, mounted, toggleTheme } = useTheme();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: 'Serviços' },
    { href: '#ai-agents', label: 'Agentes de IA' },
    { href: '#automations', label: 'Automações' },
    { href: '#methodology', label: 'Metodologia' },
    { href: '#testimonials', label: 'Depoimentos' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-black/80 backdrop-blur-md border-b border-gray-800'
        : 'bg-transparent'
        }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Logo Óptima IA"
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <span>
            <span className="text-orange-600">Óptima</span> IA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          {hydrated && mounted && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-800 hover:bg-orange-600 transition-all duration-300 text-yellow-500 hover:text-white"
              aria-label="Toggle theme"
              title={isDark ? 'Modo claro' : 'Modo escuro'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <Link
            href="#contact"
            className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-500 transition-all duration-300 shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-0.5"
          >
            Fale Conosco
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-gray-400 hover:text-white"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-md border-b border-gray-800 px-6 pb-4">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="block py-2 text-gray-400 hover:text-orange-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          {hydrated && mounted && (
            <button
              onClick={() => {
                toggleTheme();
                setIsMenuOpen(false);
              }}
              className="w-full mt-2 p-2 rounded-lg bg-gray-800 hover:bg-orange-600 transition-all duration-300 text-yellow-500 hover:text-white flex items-center justify-center gap-2"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
              <span>{isDark ? 'Modo Claro' : 'Modo Escuro'}</span>
            </button>
          )}
          <Link
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="block mt-2 bg-orange-600 text-white text-center px-4 py-2 rounded-lg hover:bg-orange-500 transition-colors"
          >
            Fale Conosco
          </Link>
        </div>
      )}
    </header>
  );
};
