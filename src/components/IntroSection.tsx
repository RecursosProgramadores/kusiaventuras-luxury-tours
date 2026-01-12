import { Users, Sparkles } from 'lucide-react';

const IntroSection = () => {
  return (
    <section id="intro" className="section-padding bg-gradient-to-b from-background to-gray-50">
      <div className="container-luxury">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            ¿En qué somos diferentes?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nuestra experiencia y dedicación nos distinguen en el mercado de tours privados
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Grupos Privados */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            
            <h3 className="text-2xl font-bold text-charcoal mb-4 text-center">
              Grupos Privados
            </h3>
            <p className="text-muted-foreground leading-relaxed text-center text-lg">
              Solo tú, tu familia o amigos. Sin desconocidos. 
              <span className="font-semibold text-charcoal">Tu ritmo, tu experiencia.</span>
            </p>
          </div>

          {/* Personalización */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            
            <h3 className="text-2xl font-bold text-charcoal mb-4 text-center">
              Personalización
            </h3>
            <p className="text-muted-foreground leading-relaxed text-center text-lg">
              Cada tour diseñado especialmente para ti. 
              <span className="font-semibold text-charcoal">Tus sueños, nuestra experiencia.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
