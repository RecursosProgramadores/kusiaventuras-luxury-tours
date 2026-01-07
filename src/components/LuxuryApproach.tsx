const LuxuryApproach = () => {
  return (
    <section id="sobre-nosotros" className="section-padding bg-cream">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-display-md text-charcoal mb-6">
              Nuestro enfoque en viajes de lujo
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Los viajes privados son personales. Significan algo diferente para cada uno. 
              Para algunos, es explorar la naturaleza en soledad, para otros, el confort 
              de un tour personalizado.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nuestros asesores curan experiencias inigualables, tours a medida y aventuras 
              bespoke. Comprendemos que la privacidad es el eje principal de nuestro servicio.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div>
                  <strong className="text-charcoal">Visión:</strong>
                  <span className="text-muted-foreground ml-2">
                    Ser una agencia peruana reconocida por vender tours memorables y humanizados.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div>
                  <strong className="text-charcoal">Misión:</strong>
                  <span className="text-muted-foreground ml-2">
                    Lograr la máxima satisfacción del cliente con cada uno de nuestros servicios.
                  </span>
                </div>
              </div>
            </div>

            <a href="#sobre-nosotros" className="nav-link text-primary inline-flex items-center gap-2">
              Continúa Leyendo
              <span className="text-lg">→</span>
            </a>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <img
              src="https://cdn.chimuadventures.com/cdn/ff/Ng5joY2Vte97cq24rPV0vyMfAbYFhOhjQxnKWBnOvzk/1701843130/public/inline-images/shutterstock_319275098.jpg"
              alt="Paisaje peruano - Experiencia de lujo Kusiaventuras"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold/20 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LuxuryApproach;
