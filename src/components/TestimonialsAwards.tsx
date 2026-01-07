import { Star, Award, Shield, Clock, Users } from 'lucide-react';

const awards = [
  { icon: Award, label: "10 años de experiencia" },
  { icon: Shield, label: "Enfoque en privacidad" },
  { icon: Clock, label: "Soporte 24/7" },
  { icon: Users, label: "Satisfacción garantizada" }
];

const TestimonialsAwards = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-luxury">
        <div className="text-center mb-14">
          <h2 className="text-display-md text-charcoal mb-4">
            Por qué los viajeros exigentes eligen Kusiaventuras
          </h2>
          <div className="section-divider" />
        </div>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="relative bg-cream p-10 md:p-14">
            <div className="absolute top-6 left-8 text-primary/20 text-8xl font-display leading-none">
              "
            </div>
            
            <div className="relative">
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-gold text-gold" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl font-display text-charcoal text-center leading-relaxed mb-8">
                Muchas gracias Kusi aventuras!... Buen servicio, buenos choferes, buen guía... 
                Muchas gracias Alberto!!... por la bonita experiencia que vivimos ese fin de semana, 
                nos encantó Huancaya!!... Super recomendado!!
              </blockquote>
              
              <footer className="text-center">
                <cite className="not-italic">
                  <span className="text-primary font-medium text-lg">Eri Morimoto</span>
                  <span className="block text-muted-foreground text-sm mt-1">
                    Tour a Huancaya
                  </span>
                </cite>
              </footer>
            </div>
          </div>
        </div>

        {/* Awards/Benefits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {awards.map((award, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-6 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <award.icon size={24} />
              </div>
              <span className="text-charcoal font-medium text-sm">
                {award.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsAwards;
