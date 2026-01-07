import { MessageCircle, Plus } from 'lucide-react';

const WHATSAPP_BASE = "https://wa.me/+51999999999?text=";

const tours = [
  {
    id: 1,
    title: "Paracas & Ica",
    duration: "2 días / 1 noche",
    description: "Experiencia privada sugerida – Naturaleza, cultura, aventura y descanso en un solo viaje",
    price: "350",
    image: "https://www.peruforless.com/images/blog/Ballestas-Islands-seal-lions-and-seals.jpg"
  },
  {
    id: 2,
    title: "Nazca – Ica",
    duration: "2 días / 1 noche",
    description: "Admira desde el cielo las misteriosas Líneas de Nazca y descubre la cultura ancestral",
    price: "380",
    image: "https://cdn.britannica.com/40/153440-050-700F6869/view-Nazca-Lines-Peru.jpg"
  },
  {
    id: 3,
    title: "Jauja – Cañón de Shujto",
    duration: "2 días / 1 noche",
    description: "Explora el imponente Cañón de Shujto, uno de los secretos mejor guardados del Perú",
    price: "350",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/bc/e7/73/canon-de-shucto.jpg?w=1200&h=-1&s=1"
  },
  {
    id: 4,
    title: "Oxapampa – Pozuzo",
    duration: "3 días / 2 noches",
    description: "Sumérgete en la selva central y descubre la herencia austro-alemana",
    price: "450",
    image: "https://cdn.getyourguide.com/img/tour/515946ea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg"
  },
  {
    id: 5,
    title: "Cajamarca",
    duration: "3 días / 2 noches",
    description: "Redescubre la historia en la ciudad del rescate de Atahualpa",
    price: "480",
    image: "https://trans-americas.com/wp-content/uploads/2020/07/Cajamarca-Peru.jpg"
  },
  {
    id: 6,
    title: "Lunahuaná & Cerro Azul",
    duration: "2 días / 1 noche",
    description: "A solo unas horas de Lima, Lunahuaná te invita a la aventura y el descanso",
    price: "320",
    image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg"
  },
  {
    id: 7,
    title: "Huancaya – Vilca – Laraos",
    duration: "3 días / 2 noches",
    description: "Admira las cascadas de Cabracancha y las lagunas turquesas de Nor Yauyos",
    price: "380",
    image: "https://www.tierrasvivas.com/img/everything-you-need-to-know-before-traveling-to-huancaya-396.jpg",
    featured: true
  },
  {
    id: 8,
    title: "Tarma – La Merced",
    duration: "2 días / 1 noche",
    description: "La \"Perla de los Andes\" te espera con paisajes florales únicos",
    price: "340",
    image: "https://c8.alamy.com/comp/F9BE5J/view-of-bright-colorful-flowers-with-a-old-historic-colonial-hacienda-F9BE5J.jpg"
  }
];

const PopularTours = () => {
  return (
    <section id="destinos" className="section-padding bg-background">
      <div className="container-luxury">
        <div className="text-center mb-14">
          <h2 className="text-display-md text-charcoal mb-4">
            Nuestros tours más populares
          </h2>
          <p className="text-muted-foreground text-lg">
            Los viajes que nuestros clientes están reservando ahora
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
            <article 
              key={tour.id} 
              className={`group card-luxury ${tour.featured ? 'ring-2 ring-primary' : ''}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={tour.image}
                  alt={`Tour privado a ${tour.title}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                
                {tour.featured && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-xs uppercase tracking-wider">
                    Más Popular
                  </span>
                )}
                
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-white/80 text-xs uppercase tracking-wider">
                    {tour.duration}
                  </span>
                  <h3 className="text-white text-lg font-display font-medium mt-1">
                    {tour.title}
                  </h3>
                </div>
              </div>

              <div className="p-5">
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                  {tour.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-charcoal font-medium">
                    Desde <span className="text-primary">S/ {tour.price}</span>
                  </span>
                  
                  <a
                    href={`${WHATSAPP_BASE}Hola, quiero información sobre el tour a ${tour.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center gap-1"
                  >
                    Explorar
                    <span>→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}

          {/* Custom Tour Card */}
          <article className="group card-luxury bg-primary text-white flex flex-col justify-center items-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-6 group-hover:bg-white/30 transition-colors">
              <Plus size={32} />
            </div>
            <h3 className="text-xl font-display font-medium mb-3">
              Tour Personalizado
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Crea tu propio itinerario. Nuestros expertos te ayudarán a diseñar un viaje completamente bespoke.
            </p>
            <a
              href={`${WHATSAPP_BASE}Hola, quiero crear un tour personalizado`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-medium text-sm transition-all hover:bg-white/90"
            >
              <MessageCircle size={16} />
              Crea tu tour
            </a>
          </article>
        </div>

        <div className="text-center mt-12">
          <a href="#destinos" className="nav-link text-primary inline-flex items-center gap-2">
            Ver todos los destinos
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PopularTours;
