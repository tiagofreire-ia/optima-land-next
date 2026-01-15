'use client';

import { useIntersection } from '@/hooks';
import { Search, Map, Code, Rocket, BarChart3 } from 'lucide-react';
import { METHODOLOGY_STEPS } from '@/constants';

export const MethodologySection = () => {
    const { ref, isVisible } = useIntersection();

    const getIcon = (name: string) => {
        switch (name) {
            case 'Search': return <Search size={24} />;
            case 'Map': return <Map size={24} />;
            case 'Code': return <Code size={24} />;
            case 'Rocket': return <Rocket size={24} />;
            case 'BarChart3': return <BarChart3 size={24} />;
            default: return <Search size={24} />;
        }
    };

    return (
        <section id="methodology" className="py-24 section-background overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20 animate-in">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                        Metodologia <span className="text-gradient">Óptima</span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Um processo estruturado em 5 etapas para garantir o sucesso da sua transformação digital.
                    </p>
                </div>

                <div ref={ref} className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-[60px] left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className={`h-full bg-gradient-to-r from-brand-orange to-purple-600 transition-all duration-[2000ms] ease-out ${isVisible ? 'w-full' : 'w-0'
                                }`}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative">
                        {METHODOLOGY_STEPS.map((step, index) => (
                            <div
                                key={index}
                                className={`relative group md:text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                                style={{ transitionDelay: `${index * 200}ms` }}
                            >
                                {/* Connector Line (Mobile) */}
                                {index !== METHODOLOGY_STEPS.length - 1 && (
                                    <div className="md:hidden absolute left-[28px] top-[60px] w-0.5 h-[calc(100%+32px)] bg-gray-200 dark:bg-gray-800">
                                        <div className="w-full bg-brand-orange h-full origin-top transform scale-y-0 transition-transform duration-[1000ms]"
                                            style={{ transitionDelay: `${index * 300}ms` }} />
                                    </div>
                                )}

                                {/* Step Circle */}
                                <div className="relative z-10 flex md:justify-center mb-6">
                                    <div className="w-14 h-14 rounded-full bg-white dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-700 group-hover:border-brand-orange group-hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all duration-300 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:scale-110 bg-white/80 dark:bg-black/50 backdrop-blur-md">
                                        {getIcon(step.iconName)}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="pl-20 md:pl-0">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-orange transition-colors">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
