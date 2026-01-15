'use client';

import Link from 'next/link';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useState } from 'react';
import { Header, Footer } from '@/components';

export default function CookiesPage() {
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    marketing: true,
  });

  const handleToggle = (type: 'analytics' | 'marketing') => {
    setPreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookie-preferences', JSON.stringify(preferences));
    alert('Preferências de cookies salvas com sucesso!');
  };

  const handleAcceptAll = () => {
    const allAccepted = { essential: true, analytics: true, marketing: true };
    setPreferences(allAccepted);
    localStorage.setItem('cookie-preferences', JSON.stringify(allAccepted));
    alert('Todos os cookies foram aceitos!');
  };

  const handleRejectAll = () => {
    const onlyEssential = { essential: true, analytics: false, marketing: false };
    setPreferences(onlyEssential);
    localStorage.setItem('cookie-preferences', JSON.stringify(onlyEssential));
    alert('Apenas cookies essenciais foram mantidos!');
  };

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 bg-black text-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-500 transition-colors mb-8">
            <ArrowLeft size={20} />
            Voltar para Home
          </Link>
          <h1 className="text-4xl font-bold mb-8">Política de Cookies</h1>

          <div className="space-y-6 text-gray-400 leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">1. O que são Cookies?</h2>
              <p>
                Cookies são pequenos arquivos de texto armazenados no seu navegador que ajudam a melhorar sua experiência no site. Eles contêm informações sobre suas preferências e comportamento de navegação.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">2. Tipos de Cookies que Usamos</h2>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li><strong>Cookies Essenciais:</strong> Necessários para o funcionamento básico do site</li>
                <li><strong>Cookies de Análise:</strong> Ajudam-nos a entender como você usa o site</li>
                <li><strong>Cookies de Marketing:</strong> Permitem personalizar anúncios e conteúdo</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">3. Por que Usamos Cookies?</h2>
              <p>Utilizamos cookies para:</p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>Melhorar a funcionalidade do site</li>
                <li>Analisar o comportamento dos usuários</li>
                <li>Personalizar conteúdo e recomendações</li>
                <li>Medir a eficácia de campanhas de marketing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">4. Como Controlar Cookies</h2>
              <p>
                Você pode controlar e/ou deletar cookies através das configurações do seu navegador. Tenha em mente que desabilitar cookies pode afetar a funcionalidade do site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">5. Cookies de Terceiros</h2>
              <p>
                Podemos permitir que parceiros terceirizados (como Google Analytics) coloquem cookies em seu navegador para análise e publicidade. Isso está sujeito às suas preferências de privacidade.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">6. Personalizar Cookies</h2>
              <p className="mb-4">Escolha quais tipos de cookies você deseja aceitar:</p>

              <div className="space-y-4 bg-gray-900/50 p-6 rounded-lg border border-gray-700">
                {/* Essencial */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">Cookies Essenciais</p>
                    <p className="text-sm text-gray-500">Obrigatório para o funcionamento do site</p>
                  </div>
                  <div className="w-12 h-6 bg-green-600 rounded-full flex items-center justify-center">
                    <Check size={16} className="text-white" />
                  </div>
                </div>

                {/* Análise */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">Cookies de Análise</p>
                    <p className="text-sm text-gray-500">Nos ajuda a melhorar o site</p>
                  </div>
                  <button
                    onClick={() => handleToggle('analytics')}
                    className={`w-12 h-6 rounded-full flex items-center justify-center transition-all ${preferences.analytics
                        ? 'bg-green-600'
                        : 'bg-gray-700'
                      }`}
                  >
                    {preferences.analytics ? (
                      <Check size={16} className="text-white" />
                    ) : (
                      <X size={16} className="text-gray-400" />
                    )}
                  </button>
                </div>

                {/* Marketing */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">Cookies de Marketing</p>
                    <p className="text-sm text-gray-500">Para campanhas e publicidade personalizada</p>
                  </div>
                  <button
                    onClick={() => handleToggle('marketing')}
                    className={`w-12 h-6 rounded-full flex items-center justify-center transition-all ${preferences.marketing
                        ? 'bg-green-600'
                        : 'bg-gray-700'
                      }`}
                  >
                    {preferences.marketing ? (
                      <Check size={16} className="text-white" />
                    ) : (
                      <X size={16} className="text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button
                  onClick={handleSavePreferences}
                  className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-500 transition-all duration-300 shadow-lg"
                >
                  Salvar Preferências
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition-all duration-300 shadow-lg"
                >
                  Aceitar Tudo
                </button>
                <button
                  onClick={handleRejectAll}
                  className="flex-1 bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all duration-300 shadow-lg"
                >
                  Rejeitar (Apenas Essenciais)
                </button>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">7. Contato</h2>
              <p>
                Se você tiver dúvidas sobre nossa Política de Cookies, entre em contato: contato@optimati.com.br
              </p>
            </section>

            <p className="text-sm text-gray-500 mt-8">Última atualização: Janeiro de 2026</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
