// Fila superior: 5 imágenes (izquierda a derecha)
const topRowImages = [
  {
    src: "/images/paracaz-ica/islas ballestas paracas.jpg",
    alt: "Islas Ballestas - Paracas"
  },
  {
    src: "/images/huancaya - vilca - laraos/laguna aul - huancaya.jpg",
    alt: "Laguna azul - Huancaya"
  },
  {
    src: "/images/nazca - ica/011b6389-ca47-47a7-a8de-d3020072b7d3.jpg",
    alt: "Líneas de Nazca - Ica"
  },
  {
    src: "/images/paracaz-ica/reserva nacional paracas.jpg",
    alt: "Reserva Nacional de Paracas"
  },
  {
    src: "/images/huancaya - vilca - laraos/paseo en bote - huancaya.jpg",
    alt: "Paseo en bote - Huancaya"
  }
];

// Fila inferior: 5 imágenes diferentes (derecha a izquierda)
const bottomRowImages = [
  {
    src: "/images/huancaya - vilca - laraos/domos huancaya.jpg",
    alt: "Domos en Huancaya"
  },
  {
    src: "/images/cajamarca/bosque de piedras.jpg",
    alt: "Bosque de piedras - Cajamarca"
  },
  {
    src: "/images/tarma - la merced/0e5d56b9-c56e-4c39-b632-a9f9ddb6f435.jpg",
    alt: "Tarma - La Merced"
  },
  {
    src: "/images/paracaz-ica/mirador paracas.jpg",
    alt: "Mirador de Paracas"
  },
  {
    src: "/images/huancaya - vilca - laraos/mirador carhuayno - huancaya.jpg",
    alt: "Mirador Carhuayno - Huancaya"
  }
];

const GallerySection = () => {
  // Duplicar imágenes 3 veces para loop infinito sin cortes
  const topImagesExtended = [...topRowImages, ...topRowImages, ...topRowImages];
  const bottomImagesExtended = [...bottomRowImages, ...bottomRowImages, ...bottomRowImages];

  return (
    <section id="galeria" className="py-16 md:py-20 bg-gradient-to-b from-black to-gray-900 overflow-hidden">
      <div className="max-w-full">
        {/* Título */}
        <div className="text-center mb-12 px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
            Galería de Experiencias
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Momentos capturados de nuestros tours privados
          </p>
        </div>

        <div className="space-y-6">
          {/* Fila Superior - Izquierda a Derecha */}
          <div className="relative">
            <div className="marquee-container">
              <div className="marquee-content marquee-left-to-right">
                {topImagesExtended.map((image, index) => (
                  <div
                    key={index}
                    className="marquee-item group"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="marquee-image"
                      loading="lazy"
                    />
                    <div className="marquee-overlay">
                      <span className="marquee-overlay-text">{image.alt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fila Inferior - Derecha a Izquierda */}
          <div className="relative">
            <div className="marquee-container">
              <div className="marquee-content marquee-right-to-left">
                {bottomImagesExtended.map((image, index) => (
                  <div
                    key={index}
                    className="marquee-item group"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="marquee-image"
                      loading="lazy"
                    />
                    <div className="marquee-overlay">
                      <span className="marquee-overlay-text">{image.alt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Contenedor del marquee */
        .marquee-container {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        /* Contenido del marquee */
        .marquee-content {
          display: flex;
          gap: 1rem;
          width: fit-content;
        }

        /* Animación de izquierda a derecha */
        .marquee-left-to-right {
          animation: scroll-left 40s linear infinite;
        }

        /* Animación de derecha a izquierda */
        .marquee-right-to-left {
          animation: scroll-right 40s linear infinite;
        }

        /* Cada item del marquee */
        .marquee-item {
          position: relative;
          flex-shrink: 0;
          width: 280px;
          height: 360px;
          overflow: hidden;
          border-radius: 8px;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        @media (max-width: 768px) {
          .marquee-item {
            width: 220px;
            height: 280px;
          }
        }

        /* Imagen */
        .marquee-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        /* Hover en item - zoom sin detener animación */
        .marquee-item:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
          z-index: 10;
        }

        .marquee-item:hover .marquee-image {
          transform: scale(1.1);
        }

        /* Overlay con texto */
        .marquee-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding: 1.5rem;
        }

        .marquee-item:hover .marquee-overlay {
          opacity: 1;
        }

        .marquee-overlay-text {
          color: white;
          font-size: 0.875rem;
          font-weight: 600;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Keyframes para scroll infinito - izquierda a derecha */
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        /* Keyframes para scroll infinito - derecha a izquierda */
        @keyframes scroll-right {
          0% {
            transform: translateX(-33.333%);
          }
          100% {
            transform: translateX(0);
          }
        }

        /* Pausar animación al hover (opcional) */
        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default GallerySection;
