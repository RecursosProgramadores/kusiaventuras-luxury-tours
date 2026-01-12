import { ChevronDown, Eye, MessageCircle } from 'lucide-react';

const Hero = () => {

  const scrollToNext = () => {
    const element = document.querySelector('#intro');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover"
          src="/images/hedvideo.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-luxury text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-12 tracking-tight drop-shadow-2xl">
            Personaliza tu propio tour privado
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <a
              href="#tours"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#destinos')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary bg-white text-primary hover:bg-white/90 shadow-2xl flex items-center gap-2 px-8 py-4 text-lg font-semibold"
            >
              <Eye size={20} />
              Ver Tours
            </a>
            
            <a
              href="https://wa.me/+51959616986?text=Hola,%20quiero%20personalizar%20mi%20tour%20privado"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp shadow-2xl flex items-center gap-2 px-8 py-4 text-lg font-semibold"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>


      {/* No slide indicators needed for video background */}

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
