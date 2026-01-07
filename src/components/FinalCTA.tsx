import { MessageCircle, Mail } from 'lucide-react';
import { useState } from 'react';

const WHATSAPP_URL = "https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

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

        {/* Newsletter */}
        <div className="max-w-md mx-auto pt-12 border-t border-white/20">
          <h3 className="text-xl font-display font-medium mb-4">
            Suscríbete a nuestro newsletter
          </h3>
          <p className="text-white/60 text-sm mb-6">
            Recibe inspiración de viajes y ofertas exclusivas
          </p>
          
          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="flex-1 relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu email"
                required
                className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-white text-charcoal font-medium hover:bg-white/90 transition-colors"
            >
              Suscribir
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
