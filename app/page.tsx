'use client';

import { Toaster } from 'react-hot-toast';
import {
  Header,
  Footer,
  BackToTop,
  WhatsAppButton,
  CookieConsent,
  FAQSection,
} from '@/components';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AiAgentsSection } from '@/components/sections/AiAgentsSection';
import { AutomationsSection } from '@/components/sections/AutomationsSection';
import { MethodologySection } from '@/components/sections/MethodologySection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { TechStackSection } from '@/components/sections/TechStackSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Toaster position="top-center" reverseOrder={false} />

      <main className="flex-grow">
        <HeroSection />
        <TechStackSection />
        <ServicesSection />
        <AiAgentsSection />
        <AutomationsSection />
        <MethodologySection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
