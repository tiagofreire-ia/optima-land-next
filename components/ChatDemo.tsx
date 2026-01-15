'use client';

import { useState, useEffect } from 'react';
import { Bot, User } from 'lucide-react';

interface ComponentProps { }

const MESSAGES = [
    { role: 'user', text: 'Olá! Gostaria de agendar uma consultoria.' },
    { role: 'bot', text: 'Claro! Tenho horários amanhã às 14h ou 16h. Qual prefere?' },
    { role: 'user', text: 'Às 14h fica ótimo.' },
    { role: 'bot', text: 'Perfeito! Agendado para amanhã às 14h. Já enviei o convite!' },
];

export const ChatDemo = ({ }: ComponentProps) => {
    const [visibleMessages, setVisibleMessages] = useState<number>(0);
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        const runSimulation = () => {
            if (visibleMessages < MESSAGES.length) {
                setIsTyping(true);
                // Simulate thinking/typing time
                timeout = setTimeout(() => {
                    setIsTyping(false);
                    setVisibleMessages((prev) => prev + 1);
                }, 1500);
            } else {
                // Reset simulation loop
                timeout = setTimeout(() => {
                    setVisibleMessages(0);
                }, 3000);
            }
        };

        timeout = setTimeout(runSimulation, 1000);

        return () => clearTimeout(timeout);
    }, [visibleMessages]);

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="glass-card rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl">
                {/* Header */}
                <div className="bg-gradient-to-r from-gray-100 to-white dark:from-gray-900 dark:to-black p-4 border-b border-gray-200 dark:border-white/10 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center border border-brand-orange/50">
                        <Bot size={20} className="text-brand-orange" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm">Óptima Assistant</h3>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">Online</span>
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="h-[350px] p-4 flex flex-col gap-4 overflow-y-auto bg-gray-50 dark:bg-black/40 relative">
                    {MESSAGES.slice(0, visibleMessages).map((msg, idx) => (
                        <div
                            key={idx}
                            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''
                                } animate-in fade-in slide-in-from-bottom-2 duration-300`}
                        >
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user'
                                    ? 'bg-purple-600/20 text-purple-400'
                                    : 'bg-brand-orange/20 text-brand-orange'
                                    }`}
                            >
                                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                            </div>
                            <div
                                className={`p-3 rounded-2xl max-w-[80%] text-sm ${msg.role === 'user'
                                    ? 'bg-purple-600 text-white rounded-br-none'
                                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-bl-none shadow-sm dark:shadow-none'
                                    }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
                                <Bot size={14} />
                            </div>
                            <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl rounded-bl-none shadow-sm dark:shadow-none">
                                <div className="flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Input Area (Mock) */}
                <div className="p-3 bg-white dark:bg-gray-900/50 border-t border-gray-200 dark:border-white/5">
                    <div className="bg-gray-100 dark:bg-black/50 rounded-full px-4 py-2 text-sm text-gray-500 border border-gray-200 dark:border-white/5">
                        Digite sua mensagem...
                    </div>
                </div>
            </div>
        </div>
    );
};
