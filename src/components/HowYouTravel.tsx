import { Users, MapPin, Calendar } from 'lucide-react';

const travelOptions = [
  {
    icon: Users,
    title: "Por Tipo de Viajero",
    description: "Profesionales, parejas, familias, amigos, jubilados (25-65 años)",
    items: ["Parejas románticas", "Grupos de amigos", "Familias con niños", "Viajeros empresariales"]
  },
  {
    icon: MapPin,
    title: "Por Destino",
    description: "Explora los mejores destinos del Perú",
    items: ["Sierra Central", "Costa Sur", "Selva Central", "Norte Peruano"]
  },
  {
    icon: Calendar,
    title: "Por Duración",
    description: "Escoge según tu disponibilidad",
    items: ["Full Day", "2 días / 1 noche", "3 días / 2 noches", "Tours extendidos"]
  }
];

const HowYouTravel = () => {
  return (
    <section className="section-padding bg-warm-gray">
      <div className="container-luxury">
        <div className="text-center mb-14">
          <h2 className="text-display-md text-charcoal mb-4">
            ¿Cómo viajas?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Encuentra el viaje perfecto según tus preferencias
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {travelOptions.map((option, index) => (
            <div 
              key={index} 
              className="bg-background p-8 hover:shadow-elevated transition-all duration-300 group cursor-pointer"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <option.icon size={26} />
              </div>
              
              <h3 className="text-xl font-display font-medium text-charcoal mb-3">
                {option.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-5">
                {option.description}
              </p>
              
              <ul className="space-y-2">
                {option.items.map((item, i) => (
                  <li key={i} className="text-sm text-charcoal/80 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowYouTravel;
