'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Meu negócio é pequeno. A IA é para mim?',
    answer: 'Com certeza! A automação com IA é altamente escalável e pode beneficiar empresas de todos os portes, otimizando tarefas, reduzindo custos operacionais e liberando sua equipe para focar em atividades estratégicas.',
  },
  {
    question: 'Quanto tempo leva para implementar uma solução?',
    answer: 'O tempo de implementação varia com a complexidade. Um chatbot simples pode levar poucas semanas, enquanto uma automação de processos mais complexa pode levar alguns meses. Nosso diagnóstico inicial sempre inclui uma estimativa de prazo detalhada.',
  },
  {
    question: 'Preciso de conhecimento técnico para usar as ferramentas?',
    answer: 'Não. Nós cuidamos de toda a parte técnica. Entregamos a solução pronta para uso e oferecemos todo o treinamento necessário para que sua equipe possa gerenciar as ferramentas de forma simples e intuitiva.',
  },
  {
    question: 'Como garantem a segurança dos meus dados?',
    answer: 'A segurança é nossa prioridade. Utilizamos criptografia de ponta a ponta e seguimos rigorosamente a LGPD. Seus dados são processados em ambientes seguros e nunca são compartilhados com terceiros sem sua autorização explícita.',
  },
  {
    question: 'Vocês fazem integrações com sistemas legados ou internos?',
    answer: 'Sim! Nossa equipe é especializada em criar "pontes" entre sistemas modernos de IA e softwares legados (ERPs, CRMs antigos, bancos de dados SQL). Desenvolvemos APIs e conectores personalizados para garantir que tudo funcione em harmonia.',
  },
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 section-background">
      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <div className="bg-gray-800/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-700 dark:border-gray-800 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Perguntas Frequentes</h2>
            <p className="text-lg text-gray-400 mt-2">Tudo o que você precisa saber.</p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-700 dark:border-gray-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-center p-4 bg-gray-800/30 dark:bg-gray-900/30 hover:bg-gray-700/30 dark:hover:bg-gray-800/30 transition-colors text-left"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-white">{item.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-orange-500 transition-transform ${openIndex === index ? 'rotate-180' : ''
                      }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-4 py-4 bg-gray-900/50 dark:bg-black/50 border-t border-gray-700 dark:border-gray-800 text-gray-300 animate-in fade-in">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
