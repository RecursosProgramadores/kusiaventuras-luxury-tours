import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Destinations from '@/components/Destinations';
import Testimonials from '@/components/Testimonials';
import Gallery from '@/components/Gallery';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const Index = () => {
  useEffect(() => {
    // Set document metadata for SEO
    document.title = 'Kusiaventuras | Tours Privados en Perú - Viajes Personalizados Lima';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Agencia de viajes privada en Lima con 10 años de experiencia. Tours personalizados a Huancaya, Paracas, Nazca y más. Privacidad, seguridad y confort garantizados.');
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <Destinations />
      <Testimonials />
      <Gallery />
      <Blog />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default Index;
