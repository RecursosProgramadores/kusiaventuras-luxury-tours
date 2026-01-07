import { Shield, Users, Heart, MapPin } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Privacidad Total',
    description: 'Tours exclusivamente privados. Viaja solo con quienes tú elijas.',
  },
  {
    icon: Users,
    title: 'Servicio Personalizado',
    description: 'Itinerarios a medida según tus preferencias y expectativas.',
  },
  {
    icon: Heart,
    title: 'Experiencia Humanizada',
    description: '10 años creando momentos memorables con atención personal.',
  },
  {
    icon: MapPin,
    title: 'Recogida en Casa',
    description: 'Comodidad desde el primer momento. Te buscamos donde estés.',
  },
];

const About = () => {
  return (
    <section id="sobre-nosotros" className="section-padding bg-cream">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Nuestra Historia
          </p>
          <h2 className="text-display-md text-foreground mb-6">
            Sobre Kusiaventuras
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-body-lg text-muted-foreground">
            Nacimos hace 10 años con un compromiso claro: crear una agencia de viajes que brinda 
            tours privados a nivel nacional, comprendiendo que cada cliente merece elegir según 
            sus posibilidades y expectativas.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-display-md text-foreground">
              La Privacidad es Nuestro Eje Principal
            </h3>
            <p className="text-body text-muted-foreground">
              Comprendemos que la privacidad es fundamental. Por eso, nuestros tours son 
              exclusivamente privados: tú decides las actividades, los beneficios y con quién 
              deseas viajar. Nada de grupos grandes ni desconocidos.
            </p>
            <p className="text-body text-muted-foreground">
              Nuestro público son profesionales, empresarios, jubilados, parejas, familias y 
              amigos de 25 a 65 años que valoran la seguridad, el confort y la exclusividad. 
              Ubicados en Lima, nuestro destino estrella es Huancaya, con precios enfocados 
              en calidad (350-380 soles).
            </p>
            
            <div className="pt-4 border-t border-border">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display text-lg text-foreground mb-2">Nuestra Visión</h4>
                  <p className="text-sm text-muted-foreground">
                    Ser una agencia peruana reconocida por vender tours memorables y humanizados, 
                    de gran valor, que ofrece servicios turísticos privados a nivel nacional.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-lg text-foreground mb-2">Nuestra Misión</h4>
                  <p className="text-sm text-muted-foreground">
                    Lograr la máxima satisfacción del cliente con cada uno de nuestros servicios, 
                    creando experiencias únicas e inolvidables.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://www.tierrasvivas.com/img/everything-you-need-to-know-before-traveling-to-huancaya-396.jpg"
              alt="Paisaje turístico de Huancaya - Tours privados en Perú"
              className="w-full h-[500px] object-cover shadow-elevated"
            />
            <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-8 shadow-elevated">
              <p className="text-4xl font-display font-bold">10+</p>
              <p className="text-sm uppercase tracking-wider">Años de Experiencia</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center p-8 bg-background rounded-sm shadow-soft hover:shadow-medium transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-display text-xl text-foreground mb-3">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
