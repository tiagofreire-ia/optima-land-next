'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export const CookieConsent = () => {
  const [showCookie, setShowCookie] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowCookie(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShowCookie(false);
    toast.success('Cookies aceitos!');
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShowCookie(false);
  };

  if (!showCookie) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gray-900 dark:bg-black border-t border-gray-800 dark:border-gray-700 p-4 md:p-6">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-2">Política de Cookies</h3>
            <p className="text-gray-400 text-sm">
              Utilizamos cookies para melhorar sua experiência no site. Ao continuar navegando, você concorda com nossa{' '}
              <a href="/privacy" className="text-orange-500 hover:text-orange-400 underline">
                política de privacidade
              </a>
              .
            </p>
          </div>
          <div className="flex gap-3 md:ml-4">
            <button
              onClick={handleDecline}
              className="px-4 py-2 text-sm border border-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors"
            >
              Recusar
            </button>
            <button
              onClick={handleAccept}
              className="px-4 py-2 text-sm bg-orange-600 text-white rounded-lg hover:bg-orange-500 transition-colors"
            >
              Aceitar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
