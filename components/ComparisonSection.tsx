'use client';

import { useIntersection } from '@/hooks';
import {
    X,
    Check,
    FileSpreadsheet,
    Clock,
    AlertTriangle,
    Zap,
    TrendingUp,
    Bot
} from 'lucide-react';

export const ComparisonSection = () => {
    const { ref, isVisible } = useIntersection();

    return (
        <section className="py-20 section-background">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 animate-in">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                        O Impacto da <span className="text-gradient">Automação</span>
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
                        Veja a diferença real que a IA faz no seu dia a dia.
                    </p>
                </div>

                <div
                    ref={ref}
                    className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                        }`}
                >
                    {/* Before: Manual Mode */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-red-500/5 blur-xl group-hover:bg-red-500/10 transition-colors duration-500"></div>
                        <div className="relative h-full bg-gray-100/90 dark:bg-gray-900/50 backdrop-blur-sm border border-red-900/10 dark:border-red-900/30 rounded-2xl p-8 grayscale-[0.5] hover:grayscale-0 transition-all duration-500">
                            <div className="flex items-center gap-3 mb-6 border-b border-red-900/30 pb-4">
                                <div className="w-12 h-12 rounded-full bg-red-900/20 flex items-center justify-center text-red-500">
                                    <X size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-red-400">Modo Tradicional</h3>
                                    <p className="text-sm text-gray-500">Lento e sujeito a erros</p>
                                </div>
                            </div>

                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="mt-1 text-red-500/50"><FileSpreadsheet size={20} /></div>
                                    <div>
                                        <strong className="block text-gray-700 dark:text-gray-300">Planilhas Infinitas</strong>
                                        <p className="text-sm text-gray-500">Dados descentralizados e entrada manual.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="mt-1 text-red-500/50"><Clock size={20} /></div>
                                    <div>
                                        <strong className="block text-gray-700 dark:text-gray-300">Horas Perdidas</strong>
                                        <p className="text-sm text-gray-500">Tarefas repetitivas consomem 40% do tempo.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="mt-1 text-red-500/50"><AlertTriangle size={20} /></div>
                                    <div>
                                        <strong className="block text-gray-700 dark:text-gray-300">Erros Humanos</strong>
                                        <p className="text-sm text-gray-500">Falhas de comunicação e dados incorretos.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* After: Optima Mode */}
                    <div className="relative group transform md:-translate-y-4">
                        <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                        <div className="relative h-full bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-2xl p-8 shadow-lg dark:shadow-none">
                            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-white/10 pb-4">
                                <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                                    <Check size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Modo Óptima AI</h3>
                                    <p className="text-sm text-brand-orange">Instantâneo e preciso</p>
                                </div>
                            </div>

                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="mt-1 text-brand-orange"><Bot size={20} /></div>
                                    <div>
                                        <strong className="block text-gray-900 dark:text-white">Agentes Inteligentes</strong>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Robôs que trabalham 24/7 sem pausa.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="mt-1 text-brand-orange"><Zap size={20} /></div>
                                    <div>
                                        <strong className="block text-gray-900 dark:text-white">Execução Instantânea</strong>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Processos que levavam horas, feitos em segundos.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="mt-1 text-brand-orange"><TrendingUp size={20} /></div>
                                    <div>
                                        <strong className="block text-gray-900 dark:text-white">Escala Infinita</strong>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Atenda 1 ou 10.000 clientes com a mesma qualidade.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
