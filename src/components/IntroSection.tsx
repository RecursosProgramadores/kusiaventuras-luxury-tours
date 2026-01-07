import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

const IntroSection = () => {
  return (
    <section id="intro" className="section-padding bg-background">
      <div className="container-luxury text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-display-md text-charcoal mb-8">
            Los expertos en viajes de lujo
          </h2>
          
          <p className="text-body-lg text-muted-foreground mb-10 leading-relaxed">
            Nos especializamos en crear experiencias memorables y personalizadas que conectan 
            a nuestros clientes con el Perú de manera pensada, inspirándolos a explorarlo con 
            curiosidad, humildad y un sentido de maravilla. Así que comencemos. 
            <span className="text-charcoal font-medium"> Hagamos algo extraordinario.</span>
          </p>
          
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle size={18} />
            Inicia Tu Viaje
          </a>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
