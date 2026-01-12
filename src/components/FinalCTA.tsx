import { MessageCircle, Mail } from 'lucide-react';
import { useState } from 'react';

const WHATSAPP_URL = "https://wa.me/+51959616986?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

const FinalCTA = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup logic would go here
    setEmail('');
    alert('¡Gracias por suscribirte!');
  };

  return (
    <section className="section-padding bg-charcoal text-white">
      <div className="container-luxury text-center">
        <h2 className="text-display-md text-white mb-6">
          ¿Listo para empezar?
        </h2>
        
        <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
          Conversemos sobre tu próximo viaje. Sin compromisos, sin fees ocultos. 
          Solo tu viaje soñado esperándote.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp text-lg mb-16"
        >
          <MessageCircle size={22} />
          Contáctanos
        </a>
      </div>
    </section>
  );
};

export default FinalCTA;
