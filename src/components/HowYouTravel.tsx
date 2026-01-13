import { ArrowRight, X } from 'lucide-react';
import { useState } from 'react';

const WHATSAPP_BASE = "https://wa.me/+51959616986?text=";

const travelCategories = [
  {
    id: 'familia',
    title: "FAMILIA",
    image: "/images/viaje/tourfamiliar.jpg",
    alt: "Tours para familias en Perú",
    description: "Viajar juntos, con la tranquilidad de estar en buenas manos. Un viaje en familia es mucho más que salir de la rutina: es compartir tiempo real, conversar sin prisas, ver a los hijos disfrutar y sentir la calma de saber que todo está organizado. En un tour privado familiar con Kusiaventuras, la experiencia comienza desde el primer contacto.",
    features: [
      "Movilidad privada y segura",
      "Ritmos tranquilos, sin apuros",
      "Paradas pensadas para el descanso",
      "Atención personalizada para grandes y pequeños",
      "Sin presión por cumplir horarios imposibles",
      "Cada recorrido se ajusta a las necesidades de la familia"
    ]
  },
  {
    id: 'parejas',
    title: "PAREJAS",
    image: "/images/viaje/tourpareja.jpg",
    alt: "Tours románticos para parejas",
    description: "Cuando el destino acompaña al momento. Viajar en pareja es regalarse tiempo: tiempo para conversar, reír, descubrir y reconectar lejos del ruido cotidiano. Los viajes privados en pareja están pensados para quienes buscan algo más que fotos bonitas: buscan momentos íntimos, paisajes que inspiren y experiencias sin interrupciones.",
    features: [
      "Movilidad exclusiva y privada",
      "Paradas estratégicas en lugares románticos",
      "Destinos cuidadosamente seleccionados",
      "Libertad de disfrutar a su propio ritmo",
      "Sin multitudes ni itinerarios apretados",
      "Cada detalle acompaña la experiencia"
    ]
  },
  {
    id: 'grupos',
    title: "GRUPOS",
    image: "/images/viaje/tourgrupo.jpg",
    alt: "Tours para grupos de amigos",
    description: "Compartir experiencias, sin perder comodidad. Viajar en grupo no tiene por qué ser caótico. Cuando el viaje es privado y bien organizado, se convierte en una experiencia fluida, cómoda y memorable. Organizamos viajes privados para grupos de amigos, viajes corporativos y grupos especiales.",
    features: [
      "Logística y coordinación profesional",
      "Itinerario adaptado al perfil del grupo",
      "Respeto por intereses y niveles de energía",
      "Ideal para amigos, empresas y familias ampliadas",
      "Equipo profesional detrás de cada detalle",
      "El grupo se siente acompañado y organizado"
    ]
  },
  {
    id: 'luna-de-miel',
    title: "LUNA DE MIEL",
    image: "/images/viaje/tourmiel.jpg",
    alt: "Tours de luna de miel",
    description: "Un inicio que merece ser inolvidable. La luna de miel no es un viaje cualquiera: es el primer gran recuerdo de una nueva etapa. Diseñamos lunas de miel privadas y exclusivas, donde cada experiencia está pensada para celebrar el amor con calma, romanticismo y atención personalizada.",
    features: [
      "Destinos seleccionados especialmente",
      "Experiencias íntimas y exclusivas",
      "Tiempos flexibles sin presiones",
      "Servicio que cuida cada detalle",
      "Nada improvisado, nada genérico",
      "Solo momentos que se recuerdan toda la vida"
    ]
  },
  {
    id: 'solo',
    title: "SOLO",
    image: "/images/viaje/toursolo.jpg",
    alt: "Tours para viajeros solos",
    description: "Libertad, seguridad y experiencias con sentido. Viajar solo es una decisión valiente: es una forma de reconectar contigo mismo, explorar nuevos lugares y vivir experiencias a tu propio ritmo. Disfrutas la libertad de viajar solo, pero con la tranquilidad de saber que no estás desprotegido.",
    features: [
      "Organización profesional completa",
      "Movilidad privada y segura",
      "Seguridad y respaldo constante",
      "Libertad de viajar a tu ritmo",
      "Experiencias pensadas para tu comodidad",
      "Te sientes cómodo, seguro y presente en el viaje"
    ]
  }
];

const HowYouTravel = () => {
  const [selectedCategory, setSelectedCategory] = useState<typeof travelCategories[0] | null>(null);

  return (
    <section id="servicios" className="py-16 md:py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-[1920px] mx-auto px-4">
        {/* Container blanco central optimizado - sin bordes redondeados */}
        <div className="bg-white p-6 md:p-8 lg:p-10 shadow-2xl">
          
          {/* Título compacto con detalles dorados */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-amber-500"></div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
                ¿CÓMO VIAJAS?
              </h2>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-amber-500"></div>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
              Encuentra el tipo de viaje que mejor se adapta a ti. Cada experiencia es única, diseñada para diferentes formas de viajar y disfrutar.
            </p>
          </div>

          {/* Grid de Cards Premium optimizado */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 mb-6">
            {travelCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category)}
                className="group relative aspect-[3/4] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* Imagen con efecto zoom */}
                <img
                  src={category.image}
                  alt={category.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay oscuro */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/60 transition-all duration-500" />
                
                {/* Título centrado */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white text-lg md:text-xl lg:text-2xl font-bold tracking-widest text-center px-3 transform group-hover:scale-105 transition-transform duration-500">
                    {category.title}
                  </h3>
                </div>
                
                {/* Indicador hover */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-amber-500 scale-0 group-hover:scale-100 transition-transform duration-500" />
              </button>
            ))}
          </div>

          {/* Botón Ver Más compacto */}
          <div className="text-center">
            <a
              href={`${WHATSAPP_BASE}Hola, quiero información sobre tours personalizados`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#003468] text-white font-semibold text-xs uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Ver Más Opciones
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedCategory && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedCategory(null)}
        >
          <div 
            className="relative w-full max-w-4xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setSelectedCategory(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
              aria-label="Cerrar"
            >
              <X size={24} />
            </button>

            {/* Imagen del modal */}
            <div className="relative h-64 md:h-96 overflow-hidden">
              <img
                src={selectedCategory.image}
                alt={selectedCategory.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <h3 className="absolute bottom-6 left-6 text-white text-3xl md:text-4xl font-bold tracking-widest">
                {selectedCategory.title}
              </h3>
            </div>

            {/* Contenido del modal */}
            <div className="p-6 md:p-8">
              <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
                {selectedCategory.description}
              </p>

              <h4 className="text-xl font-bold text-gray-900 mb-4">
                Lo que incluye:
              </h4>
              <ul className="space-y-3 mb-8">
                {selectedCategory.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-amber-500 font-bold mt-1">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Botón CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`${WHATSAPP_BASE}Hola, quiero información sobre tours para ${selectedCategory.title.toLowerCase()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#003468] text-white font-bold text-sm uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300"
                >
                  Solicitar Información
                </a>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-bold text-sm uppercase tracking-widest hover:border-gray-900 hover:text-gray-900 transition-all duration-300"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HowYouTravel;
