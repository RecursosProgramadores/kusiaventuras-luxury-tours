import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import IntroSection from '@/components/IntroSection';
import HowWereDifferent from '@/components/HowWereDifferent';
import PopularTours from '@/components/PopularTours';
import HowYouTravel from '@/components/HowYouTravel';
import TestimonialsAwards from '@/components/TestimonialsAwards';
import ProcessSection from '@/components/ProcessSection';
import WhatWeDo from '@/components/WhatWeDo';
import LuxuryApproach from '@/components/LuxuryApproach';
import WhyKusiaventuras from '@/components/WhyKusiaventuras';
import GallerySection from '@/components/GallerySection';
import BlogSection from '@/components/BlogSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const Index = () => {
  useEffect(() => {
    document.title = 'Kusiaventuras | Tours Privados de Lujo en Perú - Viajes Personalizados Lima';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Agencia de viajes privada en Lima con 10 años de experiencia. Tours personalizados de lujo a Huancaya, Paracas, Nazca y más. Privacidad, seguridad y confort garantizados.');
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <IntroSection />
      <HowWereDifferent />
      <PopularTours />
      <HowYouTravel />
      <TestimonialsAwards />
      <ProcessSection />
      <WhatWeDo />
      <LuxuryApproach />
      <WhyKusiaventuras />
      <GallerySection />
      <BlogSection />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default Index;
