import { ArrowRight, Calendar } from 'lucide-react';

const blogPosts = [
  {
    title: 'Guía Completa para Tours Privados en Huancaya',
    excerpt: 'Descubre todo lo que necesitas saber para planificar tu viaje privado a Huancaya: mejor época, qué llevar, actividades imperdibles y consejos locales.',
    image: 'https://www.tierrasvivas.com/img/everything-you-need-to-know-before-traveling-to-huancaya-396.jpg',
    date: '15 Enero 2026',
    category: 'Guías de Viaje',
  },
  {
    title: 'Por Qué Elegir Viajes Personalizados en Perú',
    excerpt: 'Las ventajas de los tours privados frente a los grupales: privacidad, flexibilidad, seguridad y una experiencia verdaderamente a tu medida.',
    image: 'https://cdn.getyourguide.com/img/tour/515946ea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg',
    date: '8 Enero 2026',
    category: 'Consejos',
  },
  {
    title: 'Los Mejores Destinos Privados Cerca de Lima',
    excerpt: 'Escapadas exclusivas a pocas horas de la capital: Huancaya, Lunahuaná, Paracas y más destinos perfectos para un fin de semana memorable.',
    image: 'https://www.peruforless.com/images/blog/Ballestas-Islands-seal-lions-and-seals.jpg',
    date: '2 Enero 2026',
    category: 'Destinos',
  },
];

const Blog = () => {
  return (
    <section id="blog" className="section-padding bg-cream">
      <div className="container-luxury">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Inspiración de Viaje
          </p>
          <h2 className="text-display-md text-foreground mb-6">
            Blog de Viajes
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-body-lg text-muted-foreground">
            Consejos, guías y secretos para aprovechar al máximo tus tours privados en Perú.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article key={index} className="card-luxury group cursor-pointer">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 text-xs uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
                
                <h3 className="font-display text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                  Leer más
                  <ArrowRight size={16} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
