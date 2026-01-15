'use client';

import { useIntersection } from '@/hooks';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, Linkedin, Instagram, Twitter } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/config';

export const Footer = () => {
  const { ref, isVisible } = useIntersection();

  return (
    <footer
      ref={ref}
      className={`bg-black text-white border-t border-gray-800 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
    >
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-center items-center justify-center">
          {/* Brand */}
          <div className="flex flex-col items-center">
            <div className="flex items-center mb-2">
              <Image
                src="/logo.png"
                alt="Logo Óptima IA"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <h3 className="text-xl font-bold ml-2">
                <span className="text-orange-600">Óptima</span> IA
              </h3>
            </div>
            <p className="text-gray-400">Automatizando o futuro dos negócios.</p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center">
            <h4 className="font-semibold mb-3 text-white">Contato</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Mail size={16} className="text-orange-600" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Phone size={16} className="text-orange-600" />
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center">
            <h4 className="font-semibold mb-3 text-white">Siga-nos</h4>
            <div className="flex space-x-4 justify-center">
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={CONTACT_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Links Úteis */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-800 text-sm">
          <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors">
            Política de Privacidade
          </Link>
          <Link href="/terms" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors">
            Termos de Serviço
          </Link>
          <Link href="/cookies" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors">
            Política de Cookies
          </Link>
          <div className="text-gray-500">© 2026 Óptima IA</div>
        </div>
      </div>
    </footer>
  );
};
