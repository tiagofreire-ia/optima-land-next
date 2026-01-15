import { ContactForm } from '@/components/ContactForm';

export const ContactSection = () => {
    return (
        <section id="contact" className="py-20 section-background">
            <div className="container mx-auto px-6 relative z-10">
                <div className="glass-card rounded-xl p-8 md:p-12 lg:p-16 animate-in">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">Vamos conversar?</h2>
                        <p className="text-lg text-gray-400 mt-2">
                            Preencha o formulário e vamos descobrir como a IA pode transformar seu negócio.
                        </p>
                    </div>

                    <ContactForm />
                </div>
            </div>
        </section>
    );
};
