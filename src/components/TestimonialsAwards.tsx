import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Eri Morimoto',
    tour: 'Tour a Huancaya',
    rating: 5,
    text: 'Muchas gracias Kusi aventuras!... Buen servicio, buenos choferes, buen guía... Muchas gracias Alberto!!... por la bonita experiencia que vivimos ese fin de semana, nos encantó Huancaya!!... Super recomendado!!'
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    tour: 'Tour a Paracas',
    rating: 5,
    text: 'Una experiencia inolvidable! El servicio fue impecable, desde la organización hasta cada detalle del viaje. Los guías son muy profesionales y conocedores. Definitivamente volveremos para explorar más destinos con Kusiaventuras.'
  },
  {
    id: 3,
    name: 'María González',
    tour: 'Tour a Oxapampa',
    rating: 5,
    text: 'Excelente atención y calidad en todo el servicio. Las instalaciones fueron de primera y el itinerario perfectamente planificado. Me encantó la atención personalizada y la flexibilidad del equipo. 100% recomendado para quienes buscan experiencias únicas.'
  }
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

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="relative bg-cream p-8 md:p-10">
              <div className="absolute top-4 left-6 text-primary/20 text-6xl font-display leading-none">
                "
              </div>
              
              <div className="relative">
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-gold text-gold" />
                  ))}
                </div>
                
                <blockquote className="text-lg font-display text-charcoal text-center leading-relaxed mb-6">
                  {testimonial.text}
                </blockquote>
                
                <footer className="text-center">
                  <cite className="not-italic">
                    <span className="text-primary font-medium text-base">{testimonial.name}</span>
                    <span className="block text-muted-foreground text-sm mt-1">
                      {testimonial.tour}
                    </span>
                  </cite>
                </footer>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsAwards;
