import { AUTOMATIONS } from '@/constants';
import { ComparisonSection } from '@/components/ComparisonSection';

export const AutomationsSection = () => {
    return (
        <>
            <ComparisonSection />
            <section id="automations" className="py-20 section-background">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-12 animate-in">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">
                            Automações <span className="text-gradient">Sob Medida</span>
                        </h2>
                        <p className="text-lg text-gray-400 mt-2 max-w-2xl mx-auto">
                            Processos inteligentes que trabalham para você 24/7, eliminando tarefas manuais e aumentando produtividade.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {AUTOMATIONS.map((automation, index) => (
                            <div
                                key={index}
                                className="glass-card p-8 rounded-xl animate-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="text-5xl mb-4">{automation.icon}</div>
                                <h3 className="text-xl font-bold text-white mb-2">{automation.title}</h3>
                                <p className="text-gray-300 mb-4">{automation.desc}</p>
                                <div className="space-y-2">
                                    {automation.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                                            <span className="w-1.5 h-1.5 bg-brand-orange rounded-full"></span>
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <p className="text-gray-400 mb-6">
                            Quer uma automação específica para seu negócio? Fale conosco e receba uma proposta personalizada.
                        </p>
                        <a
                            href="#contact"
                            className="inline-block bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-500 transition-all duration-300 shadow-lg hover:shadow-orange-500/40 transform hover:-translate-y-1"
                        >
                            Solicitar Automação Personalizada
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};
