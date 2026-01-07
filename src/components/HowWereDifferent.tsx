import { Award, Lock, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: "10 años de expertise en viajes",
    description: "Somos expertos en viajes privados – personas que viven y respiran el Perú y todo en él. Enfocados en calidad y reconocidos por nuestra excelencia."
  },
  {
    icon: Lock,
    title: "Acceso Inigualable",
    description: "Curamos viajes para viajeros que quieren ver el Perú de cerca – evitando el turismo masivo en favor de conexiones más profundas e íntimas."
  },
  {
    icon: Sparkles,
    title: "Completamente Personalizado",
    description: "Cada viaje que planeamos es diferente. Estamos aquí para ayudarte a experimentar el Perú en tus términos – para seguir tus sueños, perseguir tus pasiones."
  }
];

const HowWereDifferent = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container-luxury">
        <div className="text-center mb-16">
          <h2 className="text-display-md text-charcoal mb-4">
            Cómo somos diferentes
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-display font-medium text-charcoal mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a href="#proceso" className="nav-link text-primary inline-flex items-center gap-2">
            Aprende sobre nuestro proceso
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowWereDifferent;
