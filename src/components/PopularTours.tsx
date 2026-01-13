import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_BASE = "https://wa.me/+51959616986?text=";

const tours = [
  {
    id: 1,
    slug: "paracas-ica",
    title: "Paracas & Ica",
    duration: "2 días / 1 noche",
    description: "Experiencia privada sugerida – Naturaleza, cultura, aventura y descanso en un solo viaje",
    price: "350",
    image: "/images/tours/1paracas.jpg",
  },
  {
    id: 2,
    slug: "nazca-ica",
    title: "Nazca – Ica",
    duration: "2 días / 1 noche",
    description: "Admira desde el cielo las misteriosas Líneas de Nazca y descubre la cultura ancestral",
    price: "380",
    image: "/images/tours/2nazca.jpg"
  },
  {
    id: 3,
    slug: "jauja-canon-shujto",
    title: "Jauja – Cañón de Shujto",
    duration: "2 días / 1 noche",
    description: "Explora el imponente Cañón de Shujto, uno de los secretos mejor guardados del Perú",
    price: "350",
    image: "/images/tours/3jauja.jpg"
  },
  {
    id: 4,
    slug: "oxapampa-pozuzo",
    title: "Oxapampa – Pozuzo",
    duration: "3 días / 2 noches",
    description: "Sumérgete en la selva central y descubre la herencia austro-alemana",
    price: "450",
    image: "/images/tours/4oxapampa.jpg"
  },
  {
    id: 5,
    slug: "cajamarca",
    title: "Cajamarca",
    duration: "3 días / 2 noches",
    description: "Redescubre la historia en la ciudad del rescate de Atahualpa",
    price: "480",
    image: "/images/tours/5cajamarca.jpg",
  },
  {
    id: 6,
    slug: "lunahuana-cerro-azul",
    title: "Lunahuaná & Cerro Azul",
    duration: "2 días / 1 noche",
    description: "A solo unas horas de Lima, Lunahuaná te invita a la aventura y el descanso",
    price: "320",
    image: "/images/tours/6lunahuana.jpg"
  },
  {
    id: 7,
    slug: "huancaya-vilca-laraos",
    title: "Huancaya – Vilca – Laraos",
    duration: "3 días / 2 noches",
    description: "Admira las cascadas de Cabracancha y las lagunas turquesas de Nor Yauyos",
    price: "380",
    image: "/images/tours/7huancaya.jpg",
    featured: true
  },
  {
    id: 8,
    slug: "tarma-la-merced",
    title: "Tarma – La Merced",
    duration: "2 días / 1 noche",
    description: "La \"Perla de los Andes\" te espera con paisajes florales únicos",
    price: "340",
    image: "/images/tours/8merced.jpg"
  }
];

const PopularTours = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  // Variables para el drag
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const dragStartIndexRef = useRef(0);
  
  // Duplicar tours para efecto infinito (solo 2 veces)
  const extendedTours = [...tours, ...tours];
  
  // Carousel automático - 3 segundos en desktop, móvil 1 por vez
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        // Cuando llega al último tour, reinicia a posición 0
        if (next >= tours.length) {
          setTimeout(() => {
            if (carouselRef.current) {
              carouselRef.current.style.transition = 'none';
              setCurrentIndex(0);
              setTimeout(() => {
                if (carouselRef.current) {
                  carouselRef.current.style.transition = 'transform 800ms ease-in-out';
                }
              }, 50);
            }
          }, 800);
          return next;
        }
        return next;
      });
    }, 3000); // 3 segundos
    
    return () => clearInterval(interval);
  }, [isPaused]);

  // Funciones para el drag
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setIsPaused(true);
    setStartX(e.pageX);
    dragStartIndexRef.current = currentIndex;
    if (carouselRef.current) {
      carouselRef.current.style.cursor = 'grabbing';
      carouselRef.current.style.transition = 'none';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const x = e.pageX;
    const walk = (startX - x) / 2;
    const carouselWidth = carouselRef.current?.offsetWidth || 1;
    
    // En desktop: 20.4% por card (5 cards), en móvil: 100% por card (1 card)
    const isMobile = window.innerWidth < 1024;
    const cardWidth = isMobile ? carouselWidth : carouselWidth * 0.204;
    const dragDistance = Math.round(walk / cardWidth);
    
    if (Math.abs(dragDistance) >= 1) {
      const newIndex = Math.max(0, Math.min(dragStartIndexRef.current + dragDistance, tours.length - 1));
      setCurrentIndex(newIndex);
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      setTimeout(() => setIsPaused(false), 1000); // Pausa de 1s después de arrastrar
      if (carouselRef.current) {
        carouselRef.current.style.cursor = 'grab';
        carouselRef.current.style.transition = 'transform 800ms ease-in-out';
      }
    }
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleMouseUp();
    }
    setIsPaused(false);
  };

  return (
    <section id="destinos" className="py-16 md:py-20 bg-gradient-to-b from-gray-900 to-black overflow-hidden">
      {/* Contenedor optimizado con padding lateral mínimo */}
      <div className="max-w-[1800px] mx-auto px-3 sm:px-6">
        {/* Título compacto */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            Nuestros Tours Privados 
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Los viajes que nuestros clientes están reservando ahora
          </p>
        </div>

        {/* Carousel Responsivo */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="overflow-hidden">
            <div
              ref={carouselRef}
              className="flex gap-2 lg:gap-3 transition-transform duration-[800ms] ease-in-out select-none"
              style={{
                transform: `translateX(-${currentIndex * (typeof window !== 'undefined' && window.innerWidth < 1024 ? 100 : 20.4)}%)`,
                cursor: isDragging ? 'grabbing' : 'grab'
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
            >
              {extendedTours.map((tour, index) => (
                <article 
                  key={`${tour.id}-${index}`}
                  className="group relative flex-shrink-0 overflow-hidden cursor-pointer w-full lg:w-[calc(20%-7px)]"
                >
                  {/* Card Container - altura mantenida */}
                  <div className="relative h-[450px] md:h-[500px] overflow-hidden">
                    {/* Image with parallax effect */}
                    <img
                      src={tour.image}
                      alt={`Tour privado a ${tour.title}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Dark overlay gradient - Más oscuro en móvil */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 lg:via-black/50 lg:to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300" />
                    

                    
                    {/* Content overlay optimizado */}
                    <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-4">
                      {/* Top: Duration más visible con fondo sólido */}
                      <div className="flex justify-end">
                        <span className="px-3 py-1.5 bg-amber-500 text-black text-[11px] md:text-[10px] font-bold uppercase tracking-wider shadow-lg">
                          {tour.duration}
                        </span>
                      </div>
                      
                      {/* Bottom: Todo visible desde el inicio */}
                      <div className="space-y-2 md:space-y-2 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                        <h3 className="text-white text-xl md:text-lg lg:text-xl font-bold uppercase tracking-wide leading-tight drop-shadow-lg">
                          {tour.title}
                        </h3>
                        
                        <p className="text-gray-200 text-sm md:text-xs leading-relaxed line-clamp-2 drop-shadow-md">
                          {tour.description}
                        </p>
                        
                        <div className="flex items-center justify-between pt-2">
                          <div>
                            <p className="text-gray-300 text-[10px] md:text-[9px] uppercase tracking-wider mb-1 font-semibold">Desde</p>
                            <p className="text-white text-2xl md:text-xl font-bold drop-shadow-lg">
                              S/ {tour.price}
                            </p>
                          </div>
                          
                          <button
                            onClick={() => {
                              navigate(`/tour/${tour.slug}`);
                              window.scrollTo(0, 0);
                            }}
                            className="px-5 py-2.5 md:px-4 md:py-2 bg-amber-500 text-black font-bold text-xs md:text-[10px] uppercase tracking-widest hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 shadow-xl"
                          >
                            Explorar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Indicadores de paginación - Solo móvil */}
          <div className="flex lg:hidden justify-center gap-2 mt-6">
            {tours.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === index
                    ? 'w-8 h-2 bg-amber-500'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Ir al tour ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href={`${WHATSAPP_BASE}Hola, quiero crear un tour personalizado`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-amber-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <MessageCircle size={18} />
            Crear Tour Personalizado
          </a>
        </div>
      </div>
    </section>
  );
};

export default PopularTours;
