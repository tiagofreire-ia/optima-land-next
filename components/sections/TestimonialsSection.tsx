import { TESTIMONIALS } from '@/constants';
import Image from 'next/image';

export const TestimonialsSection = () => {
    return (
        <section id="testimonials" className="py-20 section-background">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-12 animate-in">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">O que Nossos Clientes Dizem</h2>
                    <p className="text-lg text-gray-400 mt-2 max-w-2xl mx-auto">
                        A satisfação de quem já confia em nosso trabalho.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <div
                            key={index}
                            className="glass-card p-8 rounded-xl animate-in flex flex-col justify-between group"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-brand-orange blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                        <Image
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            width={64}
                                            height={64}
                                            className="w-16 h-16 rounded-full border-2 border-brand-orange/50 object-cover relative z-10"
                                        />
                                    </div>
                                    <div className="text-3xl grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                                        {testimonial.companyIcon}
                                    </div>
                                </div>
                                <p className="text-gray-300 italic text-lg leading-relaxed relative">
                                    <span className="text-4xl text-brand-orange/20 absolute -top-4 -left-2">"</span>
                                    {testimonial.quote}
                                </p>
                            </div>

                            <div className="border-t border-white/5 pt-4">
                                <p className="font-bold text-white text-lg">{testimonial.name}</p>
                                <p className="text-sm text-brand-orange font-medium">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
