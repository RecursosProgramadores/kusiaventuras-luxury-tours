import { useState } from 'react';
import { MessageCircle, ChevronDown, MapPin, Star } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados%20a%20";

interface Destination {
  id: string;
  name: string;
  image: string;
  shortDescription: string;
  featured?: boolean;
  itinerary: string[];
  included: string[];
}

const destinations: Destination[] = [
  {
    id: 'huancaya',
    name: 'Huancaya – Vilca – Laraos',
    image: 'https://www.tierrasvivas.com/img/everything-you-need-to-know-before-traveling-to-huancaya-396.jpg',
    shortDescription: 'Nuestro destino estrella. Cascadas turquesas, lagunas cristalinas y paisajes andinos de ensueño en la Reserva Paisajística Nor Yauyos Cochas.',
    featured: true,
    itinerary: [
      'Día 1: Recogida en Lima, viaje escénico a Huancaya, llegada y acomodación, caminata de aclimatación.',
      'Día 2: Visita a las cascadas de Huancaya, laguna Piquecocha, pueblo de Vilca y sus miradores.',
      'Día 3: Excursión a Laraos, andenería preinca, laguna de Cochapampa, retorno a Lima.',
    ],
    included: [
      'Transporte privado ida y vuelta desde Lima',
      'Hospedaje 2 noches con desayuno',
      'Guía turístico profesional',
      'Entradas a sitios turísticos',
      'Seguro de viaje',
    ],
  },
  {
    id: 'paracas',
    name: 'Paracas & Islas Ballestas',
    image: 'https://www.peruforless.com/images/blog/Ballestas-Islands-seal-lions-and-seals.jpg',
    shortDescription: 'Fauna marina espectacular, desierto que se encuentra con el mar y la enigmática Reserva Nacional de Paracas.',
    itinerary: [
      'Día 1: Salida temprana de Lima, llegada a Paracas, tour en lancha a Islas Ballestas.',
      'Día 2: Tour por la Reserva Nacional de Paracas, playa Roja, La Catedral, retorno a Lima.',
    ],
    included: [
      'Transporte privado',
      'Tour en lancha a Islas Ballestas',
      'Hospedaje 1 noche',
      'Guía turístico',
      'Entradas',
    ],
  },
  {
    id: 'nazca',
    name: 'Nazca & Ica',
    image: 'https://cdn.britannica.com/40/153440-050-700F6869/view-Nazca-Lines-Peru.jpg',
    shortDescription: 'Sobrevuela las misteriosas Líneas de Nazca y descubre el encanto del desierto de Ica con sus oasis y viñedos.',
    itinerary: [
      'Día 1: Viaje Lima-Nazca, sobrevuelo de las Líneas de Nazca (opcional), visita a aqueductos.',
      'Día 2: Tour Ica, Huacachina, viñedos y bodegas, sandboarding opcional, retorno a Lima.',
    ],
    included: [
      'Transporte privado',
      'Hospedaje 1 noche',
      'Tour a Huacachina',
      'Visita a bodegas',
      'Guía turístico',
    ],
  },
  {
    id: 'jauja',
    name: 'Jauja – Cañón de Shucto',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/bc/e7/73/canon-de-shucto.jpg?w=1200&h=-1&s=1',
    shortDescription: 'Impresionante cañón de formaciones rocosas únicas, la histórica ciudad de Jauja y la laguna de Paca.',
    itinerary: [
      'Día 1: Viaje Lima-Jauja, visita a la laguna de Paca, centro histórico de Jauja.',
      'Día 2: Excursión al Cañón de Shucto, caminata entre formaciones rocosas, retorno a Lima.',
    ],
    included: [
      'Transporte privado',
      'Hospedaje 1 noche',
      'Guía turístico local',
      'Almuerzo típico',
    ],
  },
  {
    id: 'oxapampa',
    name: 'Oxapampa – Pozuzo – Villa Rica',
    image: 'https://cdn.getyourguide.com/img/tour/515946ea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg',
    shortDescription: 'Selva central peruana con herencia austro-alemana, cataratas, café de altura y naturaleza exuberante.',
    itinerary: [
      'Día 1: Viaje Lima-Oxapampa, llegada y recorrido por el pueblo tirolés.',
      'Día 2: Visita a Pozuzo, colonia austro-alemana, museo, cataratas.',
      'Día 3: Tour Villa Rica, fincas cafetaleras, cata de café, retorno a Lima.',
    ],
    included: [
      'Transporte privado',
      'Hospedaje 2 noches',
      'Tour por fincas cafetaleras',
      'Guía turístico',
      'Desayunos',
    ],
  },
  {
    id: 'cajamarca',
    name: 'Cajamarca',
    image: 'https://trans-americas.com/wp-content/uploads/2020/07/Cajamarca-Peru.jpg',
    shortDescription: 'Ciudad colonial histórica, el Cuarto del Rescate, Baños del Inca y las Ventanillas de Otuzco.',
    itinerary: [
      'Día 1: Vuelo Lima-Cajamarca, city tour: Plaza de Armas, Cuarto del Rescate, iglesias coloniales.',
      'Día 2: Baños del Inca, Ventanillas de Otuzco, granja Porcón.',
      'Día 3: Cumbemayo, bosque de piedras, retorno a Lima.',
    ],
    included: [
      'Vuelos ida y vuelta',
      'Hospedaje 2 noches',
      'Tours incluidos',
      'Traslados aeropuerto',
      'Guía turístico',
    ],
  },
  {
    id: 'lunahuana',
    name: 'Lunahuaná & Cerro Azul',
    image: 'https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg',
    shortDescription: 'Aventura y gastronomía a solo horas de Lima. Canotaje, viñedos, playas y el mejor ceviche.',
    itinerary: [
      'Día 1: Viaje Lima-Lunahuaná, canotaje en el río Cañete, visita a bodegas de pisco.',
      'Día 2: Cerro Azul, playa, almuerzo de mariscos, retorno a Lima.',
    ],
    included: [
      'Transporte privado',
      'Canotaje incluido',
      'Visita a bodegas',
      'Almuerzo de mariscos',
      'Guía turístico',
    ],
  },
  {
    id: 'tarma',
    name: 'Tarma – La Merced',
    image: 'https://c8.alamy.com/comp/F9BE5J/view-of-bright-colorful-flowers-with-a-old-historic-colonial-hacienda-F9BE5J.jpg',
    shortDescription: 'La Perla de los Andes con sus flores y la selva central en La Merced con cataratas y café.',
    itinerary: [
      'Día 1: Viaje Lima-Tarma, visita al Santuario de Muruhuay, talleres de flores.',
      'Día 2: Gruta de Guagapo, viaje a La Merced, cataratas de Bayoz.',
      'Día 3: Tour cafetalero, naturaleza y retorno a Lima.',
    ],
    included: [
      'Transporte privado',
      'Hospedaje 2 noches',
      'Entradas incluidas',
      'Guía turístico',
      'Desayunos',
    ],
  },
];

const DestinationCard = ({ destination }: { destination: Destination }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className={`card-luxury group ${destination.featured ? 'lg:col-span-2' : ''}`}>
      <div className={`relative overflow-hidden ${destination.featured ? 'h-80' : 'h-64'}`}>
        <img
          src={destination.image}
          alt={`Tour privado a ${destination.name} - Viajes personalizados en Perú`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        
        {destination.featured && (
          <div className="absolute top-4 left-4 bg-gold text-white px-4 py-2 text-xs uppercase tracking-wider flex items-center gap-2">
            <Star size={14} />
            Destino Estrella
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
            <MapPin size={14} />
            <span>Perú</span>
          </div>
          <h3 className="font-display text-2xl">{destination.name}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="text-muted-foreground mb-4">{destination.shortDescription}</p>
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all"
        >
          {isExpanded ? 'Ver menos' : 'Ver itinerario completo'}
          <ChevronDown className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} size={18} />
        </button>

        <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-[800px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
          <div className="space-y-6 pt-4 border-t border-border">
            <div>
              <h4 className="font-display text-lg text-foreground mb-3">Itinerario</h4>
              <ul className="space-y-2">
                {destination.itinerary.map((day, index) => (
                  <li key={index} className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30">
                    {day}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg text-foreground mb-3">Incluye</h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {destination.included.map((item, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`${WHATSAPP_URL}${encodeURIComponent(destination.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full justify-center"
            >
              <MessageCircle size={18} />
              Consultar sobre {destination.name}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

const Destinations = () => {
  return (
    <section id="destinos" className="section-padding bg-warm-gray">
      <div className="container-luxury">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Explora Perú
          </p>
          <h2 className="text-display-md text-foreground mb-6">
            Destinos Icónicos
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-body-lg text-muted-foreground">
            Cada destino es una experiencia única, diseñada a tu medida. 
            Tours privados con recogida desde tu hogar en Lima.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
