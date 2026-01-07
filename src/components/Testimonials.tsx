import { Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-luxury">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-16 h-16 mx-auto mb-8 opacity-30" />
          
          <blockquote className="text-display-md leading-relaxed mb-8">
            "Muchas gracias Kusiaventuras!... Buen servicio, buenos choferes, buen guía... 
            Muchas gracias Alberto!!... por la bonita experiencia que vivimos ese fin de semana, 
            nos encantó Huancaya!!... Super recomendado!!…"
          </blockquote>
          
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <span className="font-display text-xl">EM</span>
            </div>
            <div className="text-left">
              <p className="font-display text-lg">Eri Morimoto</p>
              <p className="text-primary-foreground/70 text-sm">Tour a Huancaya</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
