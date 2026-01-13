import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToNext = () => {
    const element = document.querySelector('#intro');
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
        <div className="absolute inset-0 bg-charcoal/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-luxury text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-display-xl text-white mb-6 tracking-tight">
            Pon el Mundo en Tus Manitos
          </h1>
          
          <p className="text-body-lg text-white/90 max-w-2xl mx-auto mb-12 font-light">
            Expertos en viajes de lujo premiados, creando journeys bespoke 
            para viajeros exigentes desde 2016
          </p>

          <a
            href="https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary bg-white text-charcoal hover:bg-white/90"
          >
            Inicia Tu Viaje
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors flex flex-col items-center gap-2 group"
        aria-label="Scroll down"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-light">Scroll</span>
        <ChevronDown size={24} className="animate-bounce" />
      </button>
    </section>
  );
};

export default Hero;
