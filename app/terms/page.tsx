'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header, Footer } from '@/components';

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20 bg-black text-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-500 transition-colors mb-8">
            <ArrowLeft size={20} />
            Voltar para Home
          </Link>
          <h1 className="text-4xl font-bold mb-8">Termos de Serviço</h1>

          <div className="space-y-6 text-gray-400 leading-relaxed">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">1. Aceitação dos Termos</h2>
              <p>
                Ao acessar e usar o site da Óptima IA, você aceita estar vinculado por estes Termos de Serviço. Se você não concordar com qualquer parte destes termos, não utilize o site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">2. Uso Licenciado</h2>
              <p>
                É concedida a você uma licença limitada, não exclusiva e intransferível para acessar e usar o site unicamente para fins comerciais legítimos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">3. Limitações de Responsabilidade</h2>
              <p>
                A Óptima IA não será responsável por danos indiretos, incidentais, especiais ou consequentes decorrentes do uso ou da incapacidade de usar nossos serviços.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">4. Propriedade Intelectual</h2>
              <p>
                Todo o conteúdo do site, incluindo texto, gráficos, logos, imagens e software, é propriedade da Óptima IA e protegido por leis de propriedade intelectual.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">5. Modificações dos Termos</h2>
              <p>
                A Óptima IA se reserva o direito de modificar estes Termos de Serviço a qualquer momento. As alterações entram em vigor imediatamente após sua publicação.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-3">6. Contato</h2>
              <p>
                Se você tiver perguntas sobre estes Termos de Serviço, entre em contato conosco: contato@optimati.com.br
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
