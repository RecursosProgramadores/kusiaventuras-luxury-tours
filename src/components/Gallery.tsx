const galleryImages = [
  {
    src: 'https://www.incatrailmachu.com/img/huancaya-discover-how-to-get-there-and-5-activities-to-enjoy-this-destination-258.jpg',
    alt: 'Cascadas de Huancaya - Tours privados en Perú',
  },
  {
    src: 'https://andinoperu.b-cdn.net/wp-content/uploads/2024/02/islas-ballestas-3.webp',
    alt: 'Islas Ballestas Paracas - Viajes personalizados',
  },
  {
    src: 'https://cdn.chimuadventures.com/cdn/ff/Ng5joY2Vte97cq24rPV0vyMfAbYFhOhjQxnKWBnOvzk/1701843130/public/inline-images/shutterstock_319275098.jpg',
    alt: 'Paisaje andino peruano - Agencia de viajes privada',
  },
  {
    src: 'https://trans-americas.com/wp-content/uploads/2020/07/Cajamarca-colonial-buildings.jpg',
    alt: 'Arquitectura colonial Cajamarca - Tours exclusivos',
  },
  {
    src: 'https://mediaim.expedia.com/localexpert/48073350/6a58d86d-6193-426b-94a6-22138d5a84f5.jpg',
    alt: 'Naturaleza peruana - Viajes memorables',
  },
  {
    src: 'https://i.ytimg.com/vi/TOR3nGGeVE0/maxresdefault.jpg',
    alt: 'Destinos turísticos Perú - Kusiaventuras',
  },
  {
    src: 'https://cdn.britannica.com/40/153440-050-700F6869/view-Nazca-Lines-Peru.jpg',
    alt: 'Líneas de Nazca - Tours aéreos privados',
  },
  {
    src: 'https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg',
    alt: 'Lunahuaná aventura - Canotaje privado',
  },
];

const Gallery = () => {
  return (
    <section id="galeria" className="section-padding bg-background">
      <div className="container-luxury">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Momentos Inolvidables
          </p>
          <h2 className="text-display-md text-foreground mb-6">
            Galería de Experiencias
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-body-lg text-muted-foreground">
            Cada fotografía cuenta una historia de viajes únicos y memorables.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden group cursor-pointer ${
                index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500 flex items-center justify-center">
                <p className="text-white text-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-display text-lg">
                  {image.alt.split(' - ')[0]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
