import { Check, MessageCircle } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

const services = [
  'Recogida y traslado desde tu hogar',
  'Guía turístico profesional incluido',
  'Vehículos privados y cómodos',
  'Itinerario 100% personalizado',
  'Seguros de viaje incluidos',
  'Alimentación de calidad',
  'Hospedaje seleccionado',
  'Atención 24/7 durante el viaje',
];

const Services = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <img
              src="https://cdn.getyourguide.com/img/tour/515946ea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg"
              alt="Viajes personalizados a Oxapampa - Tours privados en Perú"
              className="w-full h-[600px] object-cover shadow-elevated"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Nuestros Servicios
            </p>
            <h2 className="text-display-md text-foreground mb-6">
              Viajes Privados Personalizados
            </h2>
            <div className="w-16 h-0.5 bg-primary mb-8" />
            
            <p className="text-body-lg text-muted-foreground mb-8">
              Tú decides todo: el destino, las actividades, los horarios y con quién viajar. 
              Nosotros nos encargamos de que cada detalle sea perfecto, garantizando tu 
              privacidad, seguridad y máximo confort.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {services.map((service) => (
                <div key={service} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{service}</span>
                </div>
              ))}
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={20} />
              Consulta tu Viaje Personalizado
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
