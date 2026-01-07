import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

const steps = [
  {
    number: "01",
    title: "Consulta",
    description: "Usa nuestro WhatsApp. Tendremos una conversación para conocer tus expectativas y sueños de viaje."
  },
  {
    number: "02",
    title: "Recibe tu cotización gratuita",
    description: "Sin 'fee' de reserva. Te presentamos opciones personalizadas sin compromiso."
  },
  {
    number: "03",
    title: "Refinamos juntos",
    description: "Hasta que encaje perfectamente. Queremos que te sientas cómodo con cada detalle."
  },
  {
    number: "04",
    title: "Viajas",
    description: "Con confianza y soporte 24/7 durante tu journey. Nosotros nos encargamos de todo."
  }
];

const ProcessSection = () => {
  return (
    <section id="proceso" className="section-padding bg-primary text-white">
      <div className="container-luxury">
        <div className="text-center mb-16">
          <h2 className="text-display-md text-white mb-4">
            Tu Viaje a Experiencias Memorables
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Un proceso simple y personalizado para crear tu viaje perfecto
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-14">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center md:text-left">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-white/20" />
              )}
              
              <div className="relative inline-block mb-6">
                <span className="text-5xl md:text-6xl font-display font-bold text-white/20">
                  {step.number}
                </span>
              </div>
              
              <h3 className="text-xl font-display font-medium mb-3">
                {step.title}
              </h3>
              
              <p className="text-white/70 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary font-medium tracking-wide transition-all duration-300 hover:bg-white/90 hover:shadow-elevated"
          >
            <MessageCircle size={20} />
            Inicia tu consulta gratuita
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
