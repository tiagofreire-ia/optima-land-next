'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header, Footer } from '@/components';

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20 bg-black text-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-500 transition-colors mb-8">
            <ArrowLeft size={20} />
            Voltar para Home
          </Link>
          <h1 className="text-4xl font-bold mb-8">Política de Privacidade</h1>

          <div className="space-y-6 text-gray-400 leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">1. Introdução</h2>
              <p>
                A Óptima IA está comprometida com a proteção da sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos as suas informações pessoais.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">2. Informações que Coletamos</h2>
              <p>Podemos coletar informações como:</p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>Nome, e-mail e telefone</li>
                <li>Dados da empresa e cargo</li>
                <li>Informações de navegação e cookies</li>
                <li>Endereço IP e tipo de navegador</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">3. Como Usamos Suas Informações</h2>
              <p>Utilizamos as informações para:</p>
              <ul className="list-disc list-inside ml-4 mt-2">
                <li>Responder às suas solicitações</li>
                <li>Melhorar nossos serviços</li>
                <li>Enviar atualizações e promoções (com seu consentimento)</li>
                <li>Cumprir obrigações legais</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">4. Proteção de Dados</h2>
              <p>
                Implementamos medidas técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">5. Seus Direitos</h2>
              <p>
                Você tem o direito de acessar, corrigir ou solicitar a exclusão de suas informações pessoais. Entre em contato conosco através do email: contato@optimati.com.br
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">6. Contato</h2>
              <p>
                Se você tiver perguntas sobre esta Política de Privacidade, entre em contato conosco através do email: contato@optimati.com.br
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
