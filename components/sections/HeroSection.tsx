'use client';

import { useIntersection } from '@/hooks';
import { TypedText } from '@/components/TypedText';
import { ParticlesBackground } from '@/components/ParticlesBackground';
import { HERO_CONTENT } from '@/constants';

export const HeroSection = () => {
    const { ref, isVisible } = useIntersection();

    return (
        <section className="pt-36 pb-24 section-background overflow-hidden relative min-h-[90vh] flex items-center justify-center">
            <ParticlesBackground />
            <div
                ref={ref}
                className="container mx-auto px-6 text-center relative z-10"
            >
                <h1
                    className={`text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                >
                    {HERO_CONTENT.title} <br className="hidden md:block" />
                    <span className="text-gradient">{HERO_CONTENT.titleHighlight}</span>
                </h1>

                <div className="max-w-3xl mx-auto mb-8 h-20 md:h-14">
                    <p
                        className={`text-lg md:text-xl text-gray-400 transition-all duration-700 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        <TypedText
                            texts={HERO_CONTENT.subtitle}
                            speed={50}
                            backSpeed={30}
                            backDelay={2000}
                            typeDelay={800}
                        />
                    </p>
                </div>

                <div
                    className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                >
                    <a
                        href="#contact"
                        className="bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-500 transition-all duration-300 inline-block shadow-lg hover:shadow-orange-500/40 transform hover:-translate-y-1"
                    >
                        {HERO_CONTENT.cta}
                    </a>
                </div>

                {/* Stats */}
                <div
                    className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                >
                    {HERO_CONTENT.stats.map((stat, index) => (
                        <div key={index} className="p-4">
                            <div className="text-3xl font-bold text-orange-600 mb-2">{stat.number}</div>
                            <p className="text-gray-400">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
