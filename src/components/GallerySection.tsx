const images = [
  {
    src: "https://www.incatrailmachu.com/img/huancaya-discover-how-to-get-there-and-5-activities-to-enjoy-this-destination-258.jpg",
    alt: "Cascadas de Huancaya - Destino principal"
  },
  {
    src: "https://andinoperu.b-cdn.net/wp-content/uploads/2024/02/islas-ballestas-3.webp",
    alt: "Islas Ballestas - Lobos marinos"
  },
  {
    src: "https://cdn.chimuadventures.com/cdn/ff/Ng5joY2Vte97cq24rPV0vyMfAbYFhOhjQxnKWBnOvzk/1701843130/public/inline-images/shutterstock_319275098.jpg",
    alt: "Paisaje andino peruano"
  },
  {
    src: "https://trans-americas.com/wp-content/uploads/2020/07/Cajamarca-colonial-buildings.jpg",
    alt: "Arquitectura colonial de Cajamarca"
  },
  {
    src: "https://mediaim.expedia.com/localexpert/48073350/6a58d86d-6193-426b-94a6-22138d5a84f5.jpg",
    alt: "Paisaje de la selva central"
  },
  {
    src: "https://i.ytimg.com/vi/TOR3nGGeVE0/maxresdefault.jpg",
    alt: "Lagunas turquesas de Nor Yauyos"
  }
];

const GallerySection = () => {
  return (
    <section id="galeria" className="section-padding bg-background">
      <div className="container-luxury">
        <div className="text-center mb-14">
          <h2 className="text-display-md text-charcoal mb-4">
            Galería de Experiencias
          </h2>
          <p className="text-muted-foreground text-lg">
            Momentos capturados de nuestros tours privados
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div 
              key={index} 
              className={`relative overflow-hidden group cursor-pointer ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                  Ver más
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
