const WhatWeDo = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://andinoperu.b-cdn.net/wp-content/uploads/2024/02/islas-ballestas-3.webp"
              alt="Islas Ballestas - Tour exclusivo Kusiaventuras"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 -z-10" />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-display-md text-charcoal mb-6">
              Qué hacemos y por qué lo hacemos
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Desde nuestra fundación hace 10 años, Kusiaventuras se ha dedicado a crafting 
              tours privados memorables para clientes en todo el Perú.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nuestro fundador Alberto sabe esto mejor que nadie. Nacimos con el compromiso 
              de hacer una agencia de viajes que brinda tour privados a nivel nacional. 
              Porque comprendemos que el cliente debe elegir de acuerdo a sus posibilidades 
              y expectativas las actividades y beneficios que desea realizar y con quién desea viajar.
            </p>

            <a href="#galeria" className="nav-link text-primary inline-flex items-center gap-2">
              Mira nuestra galería
              <span className="text-lg">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
