import { useState, useEffect, useRef } from 'react';
import { Clock, ArrowRight, X } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "Huancaya: lo que debes saber antes de viajar a uno de los destinos más hermosos del Perú",
    excerpt: "Descubre uno de los destinos más hermosos del Perú",
    images: [
      "/images/huancaya - vilca - laraos/laguna aul - huancaya.jpg",
      "/images/huancaya - vilca - laraos/paseo en bote - huancaya.jpg"
    ],
    readTime: "8 min",
    category: "Guías de Viaje",
    fullDescription: "Huancaya no es un destino cualquiera.\n\nEs un lugar que se siente, que se respira y que se disfruta mejor cuando se visita con **calma y buena planificación**.\n\nUbicado a **más de 3,000 m s.n.m.**, en la Reserva Paisajística Nor Yauyos-Cochas, Huancaya ofrece **cascadas cristalinas, lagunas turquesas** y paisajes que invitan a desconectarse del ruido cotidiano.\n\n**¿Cuál es la mejor época para viajar?**\n\nLa mejor temporada va de **abril a noviembre**, cuando los días son más soleados y los caminos están en mejores condiciones. En época de lluvias (enero a marzo), el paisaje es más verde, pero el acceso puede ser más exigente.\n\n**¿Qué debes tener en cuenta antes de viajar?**\n\n• **Aclimatación**: No es un destino para ir con prisas. Un viaje bien organizado evita malestares.\n• **Movilidad segura**: Las rutas son escénicas, pero requieren conductores con experiencia.\n• **Horarios flexibles**: Huancaya se disfruta mejor sin itinerarios rígidos.\n• **Clima cambiante**: Ropa adecuada y asesoría previa marcan la diferencia.\n\nEn Kusiaventuras, Huancaya no es un tour improvisado.\n\nEs una **experiencia privada diseñada para que el viajero disfrute el destino con tranquilidad, seguridad y comodidad**."
  },
  {
    id: 2,
    title: "Recomendaciones clave para disfrutar un viaje sin estrés y con total tranquilidad",
    excerpt: "Disfruta tu viaje con total tranquilidad y seguridad",
    images: [
      "/images/viaje/tourfamiliar.jpg",
      "/images/viaje/tourpareja.jpg"
    ],
    readTime: "6 min",
    category: "Consejos",
    fullDescription: "Viajar debería ser sinónimo de **descanso, no de preocupación**.\n\nSin embargo, muchas malas experiencias ocurren por falta de información y mala organización.\n\n**Recomendaciones esenciales antes de cualquier viaje:**\n\n✔ **Elegir operadores formales y con experiencia**\n✔ **Priorizar movilidad privada y segura**\n✔ **Evitar itinerarios sobrecargados**\n✔ **Consultar sobre botiquín, seguros y asistencia**\n✔ **Conocer el ritmo real del viaje**\n\nUn buen viaje **no se mide por la cantidad de lugares visitados**, sino por **cómo te sientes durante el recorrido**.\n\nEn Kusiaventuras, acompañamos al cliente desde el primer contacto, explicando cada detalle y resolviendo dudas antes de salir. Eso genera **confianza y elimina la incertidumbre**.\n\n**Viajar bien planificado es viajar mejor.**"
  },
  {
    id: 3,
    title: "¿Cómo el turismo ayuda a la existencia humana y al bienestar personal?",
    excerpt: "Viajar no es un lujo, es una necesidad emocional",
    images: [
      "/images/paracaz-ica/islas ballestas paracas.jpg",
      "/images/paracaz-ica/reserva nacional paracas.jpg"
    ],
    readTime: "7 min",
    category: "Bienestar",
    fullDescription: "**\"Viajar no es un lujo.\"**\n\n**Es una necesidad emocional, mental y social.**\n\nEl turismo bien gestionado:\n\n• **Reduce el estrés**\n• **Fortalece vínculos familiares y de pareja**\n• **Estimula la creatividad**\n• **Conecta al ser humano con la naturaleza**\n• **Genera economía local y preserva culturas**\n\nCuando una persona viaja conscientemente, regresa distinta:\n\n**más tranquila, más reflexiva, más conectada consigo misma**.\n\nEn Kusiaventuras, creemos en un **turismo responsable, humano y respetuoso**, donde el viajero no solo consume un destino, sino que **vive una experiencia que aporta a su bienestar** y al desarrollo local.\n\n**Viajar es una forma de cuidarse.**"
  },
  {
    id: 4,
    title: "¿Por qué elegir un tour privado y no un tour convencional?",
    excerpt: "La diferencia entre un viaje convencional y una experiencia memorable",
    images: [
      "/images/viaje/tourgrupo.jpg",
      "/images/viaje/tourmiel.jpg"
    ],
    readTime: "5 min",
    category: "Tours Privados",
    fullDescription: "Esta es una de las decisiones más importantes al momento de viajar.\n\n**Tour convencional:**\n\n• Grupos grandes\n• Horarios rígidos\n• Ritmo impuesto\n• Poca personalización\n• Atención generalizada\n\n**Tour privado:**\n\n✔ **Movilidad exclusiva**\n✔ **Ritmos personalizados**\n✔ **Atención directa**\n✔ **Flexibilidad total**\n✔ **Mayor seguridad y confort**\n\nUn tour privado **no es solo más cómodo, es más inteligente**.\n\nEspecialmente para **familias, parejas, adultos mayores** y personas que **valoran su tiempo**.\n\nEn Kusiaventuras, el tour privado no es un extra, **es nuestra especialidad**.\n\nDiseñamos experiencias donde el viajero se siente **acompañado, escuchado y respetado**."
  },
  {
    id: 5,
    title: "Kusiaventuras: cuando el viaje se adapta a ti y no al revés",
    excerpt: "No vendemos viajes, creamos experiencias privadas con criterio",
    images: [
      "/images/nazca - ica/011b6389-ca47-47a7-a8de-d3020072b7d3.jpg",
      "/images/nazca - ica/03a3eeb7-9d48-4c35-9cad-4d703f26231d.jpg"
    ],
    readTime: "6 min",
    category: "Kusiaventuras",
    fullDescription: "**\"Cada viajero es distinto\".**\n\nPor eso, en Kusiaventuras **no trabajamos con paquetes genéricos**.\n\nAntes de recomendar un viaje:\n\n1. **Escuchamos**\n2. **Analizamos el perfil del cliente**\n3. **Diseñamos la experiencia**\n4. **Ajustamos detalles**\n5. **Acompañamos todo el proceso**\n\nNuestro enfoque es simple pero poderoso:\n\n**menos cantidad, más calidad**.\n\nPor eso nuestros clientes nos recomiendan, vuelven y confían.\n\nPorque saben que **no vendemos viajes, creamos experiencias privadas con criterio, seguridad y corazón**."
  }
];

const LuxuryApproach = () => {
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  // Duplicar posts para efecto infinito (solo 2 veces para mantener loop simple)
  const extendedPosts = [...blogPosts, ...blogPosts];
  
  // Carousel automático - 3s desktop, 1 card en móvil
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= blogPosts.length) {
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
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Carousel automático de imágenes en el modal
  useEffect(() => {
    if (!selectedPost) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % selectedPost.images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedPost]);

  // Resetear índice de imagen cuando se abre un nuevo modal
  useEffect(() => {
    if (selectedPost) {
      setCurrentImageIndex(0);
    }
  }, [selectedPost]);

  // Función para formatear texto con negritas
  const formatDescription = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-bold text-white">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <section id="blogs" className="py-16 md:py-20 dark-gradient">
      {/* Contenedor con padding lateral optimizado */}
      <div className="max-w-[1800px] mx-auto px-3 sm:px-6">
        
        {/* Título más compacto */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white title-uppercase tracking-widest mb-2">
            CONTÁNDONOS
          </h2>
          <div className="divider-gold"></div>
          <p className="text-gray-400 text-sm md:text-base mt-3 max-w-2xl mx-auto">
            Historias, guías y experiencias exclusivas para inspirar tu próximo viaje
          </p>
        </div>


        {/* Carousel Responsive: vertical en móvil, horizontal en desktop */}
        <div className="relative">
          {/* Mobile: vertical card layout, dots below */}
          <div className="block lg:hidden">
            <div className="overflow-visible flex flex-col items-center">
              <article
                key={blogPosts[currentIndex].id}
                onClick={() => setSelectedPost(blogPosts[currentIndex])}
                className="group bg-gray-900/60 backdrop-blur-sm overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:-translate-y-1 w-full max-w-xs mx-auto flex-shrink-0 relative"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden">
                  <img
                    src={blogPosts[currentIndex].images[0]}
                    alt={blogPosts[currentIndex].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 opacity-85 group-hover:opacity-90 transition-opacity duration-300" />
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 bg-[#003468] text-white text-[9px] font-bold uppercase tracking-wider">
                      {blogPosts[currentIndex].category}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end p-3">
                    <div className="space-y-2">
                      <h3 className="text-white text-base font-bold uppercase tracking-wide leading-tight drop-shadow-lg">
                        {blogPosts[currentIndex].title}
                      </h3>
                      <p className="text-gray-200 text-xs leading-relaxed line-clamp-2 drop-shadow-md">
                        {blogPosts[currentIndex].excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1 text-gray-300 text-[10px]">
                          <Clock size={11} />
                          <span>{blogPosts[currentIndex].readTime}</span>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedPost(blogPosts[currentIndex]); }}
                          className="px-5 py-2.5 bg-amber-500 text-black font-bold text-xs uppercase tracking-widest hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 shadow-xl"
                        >
                          Explorar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              {/* Pagination dots horizontal below card */}
              <div className="flex justify-center gap-2 mt-4">
                {blogPosts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`transition-all duration-300 rounded-full ${
                      currentIndex === index
                        ? 'w-8 h-2 bg-amber-500'
                        : 'w-2 h-2 bg-white/40 hover:bg-white/60'
                    }`}
                    aria-label={`Ir al blog ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
          {/* Desktop horizontal carousel (igual que antes) */}
          <div className="hidden lg:block">
            <div className="overflow-hidden">
              <div
                ref={carouselRef}
                className="flex gap-4 transition-transform duration-[800ms] ease-in-out select-none"
                style={{
                  transform: `translateX(-${currentIndex * 25}%)`
                }}
              >
                {extendedPosts.map((post, index) => (
                  <article
                    key={`${post.id}-${index}`}
                    onClick={() => setSelectedPost(post)}
                    className="group bg-gray-900/60 backdrop-blur-sm overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:-translate-y-1 flex-shrink-0 w-[calc(25%-9px)]"
                  >
                    <div className="relative h-56 md:h-72 overflow-hidden">
                      <img
                        src={post.images[0]}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 lg:via-black/50 lg:to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300" />
                      <div className="absolute top-2 left-2">
                        <span className="px-2 py-0.5 bg-[#003468] text-white text-[9px] md:text-[10px] font-bold uppercase tracking-wider">
                          {post.category}
                        </span>
                      </div>
                      <div className="absolute inset-0 flex flex-col justify-end p-3 md:p-4">
                        <div className="space-y-2 md:space-y-2">
                          <h3 className="text-white text-base md:text-sm font-bold uppercase tracking-wide leading-tight drop-shadow-lg">
                            {post.title}
                          </h3>
                          <p className="text-gray-200 text-xs md:text-xs leading-relaxed line-clamp-2 drop-shadow-md">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 text-gray-300 text-[10px] md:text-[10px]">
                              <Clock size={11} className="md:w-3 md:h-3" />
                              <span>{post.readTime}</span>
                            </div>
                            <button
                              onClick={(e) => { e.stopPropagation(); setSelectedPost(post); }}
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
          </div>
        </div>
      </div>

      {/* Modal con Carousel Automático */}
      {selectedPost && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="relative w-full max-w-5xl bg-gray-900 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/70 hover:bg-black text-white rounded-full flex items-center justify-center transition-colors"
              aria-label="Cerrar"
            >
              <X size={24} />
            </button>

            {/* Carousel de Imágenes - Sin controles */}
            <div className="relative h-64 md:h-96 overflow-hidden">
              <div className="relative w-full h-full">
                {selectedPost.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${selectedPost.title} - Imagen ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                      currentImageIndex === index ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
              
              {/* Título sobre la imagen */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block px-3 py-1 bg-[#003468] text-white text-xs font-bold uppercase tracking-wider mb-3">
                  {selectedPost.category}
                </span>
                <h3 className="text-white text-3xl md:text-4xl font-bold tracking-wide">
                  {selectedPost.title}
                </h3>
              </div>
            </div>

            {/* Contenido del modal */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                <Clock size={16} />
                <span>{selectedPost.readTime} de lectura</span>
              </div>

              <div className="text-gray-300 text-base md:text-lg leading-relaxed whitespace-pre-line">
                {formatDescription(selectedPost.fullDescription)}
              </div>

              {/* Botón de cerrar al final */}
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-6 py-3 border-2 border-amber-500 text-amber-500 font-bold text-sm uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300"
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

export default LuxuryApproach;
