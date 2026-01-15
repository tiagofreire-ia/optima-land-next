import { SERVICES } from '@/constants';

export const ServicesSection = () => {
    return (
        <section id="services" className="py-20 section-background">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-12 animate-in">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Nossas Soluções de IA</h2>
                    <p className="text-lg text-gray-400 mt-2 max-w-2xl mx-auto">
                        Oferecemos soluções personalizadas para automatizar e escalar suas operações.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.map((service, index) => (
                        <div
                            key={index}
                            className="glass-card p-8 rounded-xl animate-in group"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                            <p className="text-gray-300">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
