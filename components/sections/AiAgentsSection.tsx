import { AI_AGENTS } from '@/constants';
import { ChatDemo } from '@/components/ChatDemo';

export const AiAgentsSection = () => {
    return (
        <section id="ai-agents" className="py-20 section-background">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-12 animate-in">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Conheça Nossos <span className="text-gradient">Agentes de IA</span>
                    </h2>
                    <p className="text-lg text-gray-400 mt-2 max-w-2xl mx-auto mb-12">
                        Especialistas virtuais prontos para integrar e potencializar sua equipe.
                    </p>

                    <div className="flex justify-center">
                        <ChatDemo />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {AI_AGENTS.map((agent, index) => (
                        <div
                            key={index}
                            className="glass-card rounded-xl overflow-hidden animate-in group"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="h-48 bg-gradient-to-br from-brand-orange/10 to-neon-purple/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                <span className="text-6xl transform group-hover:scale-110 transition-transform duration-300">
                                    {agent.icon}
                                </span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-2">{agent.title}</h3>
                                <p className="text-gray-300">{agent.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
