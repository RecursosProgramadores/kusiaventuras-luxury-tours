const posts = [
  {
    title: "Guía completa para tours privados en Huancaya",
    excerpt: "Descubre todo lo que necesitas saber antes de visitar este paraíso natural en la sierra de Lima.",
    image: "https://www.tierrasvivas.com/img/everything-you-need-to-know-before-traveling-to-huancaya-396.jpg",
    category: "Guías"
  },
  {
    title: "Por qué elegir viajes personalizados en Perú",
    excerpt: "Las ventajas de optar por tours privados frente al turismo masivo tradicional.",
    image: "https://trans-americas.com/wp-content/uploads/2020/07/Cajamarca-Peru.jpg",
    category: "Consejos"
  },
  {
    title: "Los mejores destinos privados cerca de Lima",
    excerpt: "Escapadas de fin de semana ideales para desconectar sin alejarte demasiado de la capital.",
    image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
    category: "Destinos"
  }
];

const BlogSection = () => {
  return (
    <section id="inspiraciones" className="section-padding bg-cream">
      <div className="container-luxury">
        <div className="text-center mb-14">
          <h2 className="text-display-md text-charcoal mb-4">
            Inspiraciones de Viaje
          </h2>
          <p className="text-muted-foreground text-lg">
            Ideas y consejos para planificar tu próxima aventura
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article key={index} className="group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden mb-5">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-white text-charcoal text-xs uppercase tracking-wider font-medium">
                  {post.category}
                </span>
              </div>
              
              <h3 className="text-xl font-display font-medium text-charcoal mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>
              
              <span className="text-primary text-sm font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Leer más
                <span>→</span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
