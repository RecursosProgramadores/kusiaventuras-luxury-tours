import { Play, X } from 'lucide-react';
import { useState } from 'react';

const WhatWeDo = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section id="nosotros" className="py-16 md:py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Contenedor optimizado con márgenes mínimos */}
      <div className="max-w-[1920px] mx-auto px-4">
        
        {/* Header compacto */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-widest mb-2">
            QUIÉNES SOMOS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-3"></div>
        </div>

        {/* Contenedor blanco principal optimizado */}
        <div className="bg-white shadow-2xl overflow-hidden">
          
          <div className="grid lg:grid-cols-2 gap-0">
            
            {/* Columna izquierda - Contenido compacto */}
            <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
              
              {/* Título compacto */}
              <div className="mb-6">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1.5 tracking-wide leading-tight">
                  QUÉ HACEMOS
                </h3>
                <h4 className="text-xl md:text-2xl font-bold text-gray-700 tracking-wide leading-tight">
                  Y POR QUÉ LO HACEMOS
                </h4>
                <div className="w-16 h-1 bg-amber-500 mt-3"></div>
              </div>
              
              {/* Descripción optimizada */}
              <div className="space-y-3 mb-6">
                <p className="text-gray-700 text-base leading-relaxed">
                  Creamos <span className="font-semibold text-[#003468]">viajes únicos y completamente personalizados</span> que 
                  van más allá de un simple itinerario. Cada detalle es cuidadosamente diseñado 
                  pensando en tus sueños y expectativas.
                </p>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  Con <span className="font-semibold">más de 10 años de experiencia</span>, nos dedicamos a conectar a 
                  nuestros clientes con lo mejor del Perú, ofreciendo asesoría experta y 
                  acompañamiento personalizado durante todo el proceso.
                </p>

                <p className="text-gray-600 text-sm leading-relaxed">
                  Porque entendemos que cada viajero es único, y merece una experiencia que 
                  refleje sus preferencias, ritmo y estilo. <span className="font-semibold text-[#003468]">Tu viaje, tus reglas, 
                  nuestra experiencia.</span>
                </p>
              </div>
              
              {/* Botón CTA compacto */}
              <div>
                <button
                  onClick={() => setShowVideo(true)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#003468] text-white font-bold text-xs uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Play size={18} fill="currentColor" />
                  Ver la Película
                </button>
              </div>
            </div>

            {/* Columna derecha - Imagen optimizada */}
            <div className="relative h-full min-h-[350px] lg:min-h-[500px]">
              <img
                src="/images/nosotros.jpg"
                alt="Equipo Kusiaventuras - Asesoría personalizada de viajes"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Overlay sutil */}
              <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent"></div>
              
              {/* Badge decorativo compacto */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-4 py-2 shadow-xl">
                <p className="text-[#003468] font-bold text-xs">+10 AÑOS DE EXPERIENCIA</p>
              </div>
            </div>

          </div>
        </div>

        {/* Valores adicionales optimizados */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 text-center">
            <p className="text-amber-500 text-2xl md:text-3xl font-bold mb-1">100%</p>
            <p className="text-white text-xs md:text-sm">Tours Privados</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 text-center">
            <p className="text-amber-500 text-2xl md:text-3xl font-bold mb-1">24/7</p>
            <p className="text-white text-xs md:text-sm">Soporte Personalizado</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 text-center">
            <p className="text-amber-500 text-2xl md:text-3xl font-bold mb-1">1000+</p>
            <p className="text-white text-xs md:text-sm">Viajeros Felices</p>
          </div>
        </div>

      </div>

      {/* Modal de Video */}
      {showVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setShowVideo(false)}
        >
          <div 
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-0 text-white hover:text-amber-500 transition-colors"
              aria-label="Cerrar video"
            >
              <X size={32} />
            </button>

            {/* Video iframe responsive */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/2z3i0xh-FcQ?si=_n4UvS4_O8Tms3pO&autoplay=1"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WhatWeDo;
