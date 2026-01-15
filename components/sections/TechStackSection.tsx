'use client';

import Marquee from "react-fast-marquee";
import {
    Code2,
    Cpu,
    Database,
    Globe,
    Layers,
    Zap,
    Server,
    Shield
} from 'lucide-react';

import { useTheme } from '@/hooks';

export const TechStackSection = () => {
    const { isDark } = useTheme();
    const techs = [
        { name: 'OpenAI', icon: <Cpu /> },
        { name: 'Python', icon: <Code2 /> },
        { name: 'Next.js', icon: <Globe /> },
        { name: 'n8n', icon: <Zap /> },
        { name: 'LangChain', icon: <Layers /> },
        { name: 'AWS', icon: <Server /> },
        { name: 'PostgreSQL', icon: <Database /> },
        { name: 'Docker', icon: <Shield /> },
    ];

    return (
        <section className="py-10 bg-white/80 dark:bg-black/50 border-y border-gray-200 dark:border-white/5 backdrop-blur-sm transition-colors duration-300">
            <div className="container mx-auto px-6 mb-6 text-center">
                <p className="text-gray-500 dark:text-gray-400 text-sm uppercase tracking-widest font-semibold">
                    Tecnologias que dominamos
                </p>
            </div>

            <Marquee
                gradient={true}
                gradientColor={isDark ? "#050505" : "#ffffff"}
                speed={100}
                autoFill={true}
            >
                {techs.map((tech, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-2 mx-4 px-6 py-3 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-white hover:border-brand-orange hover:bg-brand-orange/90 dark:hover:bg-brand-orange/10 transition-all duration-300 cursor-default"
                    >
                        <span className="text-brand-orange">{tech.icon}</span>
                        <span className="font-medium text-lg">{tech.name}</span>
                    </div>
                ))}
            </Marquee>
        </section>
    );
};
