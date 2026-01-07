import { MessageCircle, ChevronDown } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

const Hero = () => {
  const scrollToDestinos = () => {
    const element = document.querySelector('#sobre-nosotros');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://www.incatrailmachu.com/img/huancaya-discover-how-to-get-there-and-5-activities-to-enjoy-this-destination-258.jpg"
          alt="Paisaje de Huancaya - Destino principal de tours privados en Perú"
          className="w-full h-full object-cover"
        />
        <div className="image-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-luxury text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <p className="text-sm md:text-base font-body uppercase tracking-[0.3em] text-white/80 mb-6">
            Tours Privados Personalizados
          </p>
          
          <h1 className="text-display-xl text-white mb-8">
            Viajes Privados Memorables en Perú
          </h1>
          
          <p className="text-body-lg text-white/90 max-w-2xl mx-auto mb-12">
            Agencia con 10 años de experiencia ofreciendo tours personalizados, seguros y cómodos 
            para profesionales, familias y amigos que valoran la privacidad y el confort.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-lg"
            >
              <MessageCircle size={22} />
              Contacta por WhatsApp
            </a>
            
            <button
              onClick={scrollToDestinos}
              className="btn-outline border-white text-white hover:bg-white hover:text-charcoal"
            >
              Conoce Más
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToDestinos}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={36} />
      </button>
    </section>
  );
};

export default Hero;
