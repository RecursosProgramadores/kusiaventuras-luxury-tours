import { useState } from 'react';
import { Phone } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51959616986?text=Hola,%20quiero%20información%20sobre%20tours%20privados";
const PHONE_NUMBER = "tel:+51959616986";

const WhatsAppFloat = () => {
  const [showCallTooltip, setShowCallTooltip] = useState(false);

  return (
    <>
      {/* Botón de WhatsApp - Lado derecho */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Botón principal */}
        <div className="relative">
          <div className="w-16 h-16 bg-[#25D366] rounded-full shadow-elevated flex items-center justify-center hover:scale-110 hover:shadow-2xl transition-all duration-300 p-3">
            <img src="/images/wstp.svg" alt="WhatsApp" className="w-full h-full" />
          </div>
          
          {/* Pulso animado */}
          <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20" />
        </div>
      </a>

      {/* Botón de Llamada - Lado izquierdo */}
      <a
        href={PHONE_NUMBER}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-3 group"
        aria-label="Llamar ahora"
        onMouseEnter={() => setShowCallTooltip(true)}
        onMouseLeave={() => setShowCallTooltip(false)}
      >
        {/* Botón principal */}
        <div className="relative">
          <div className="w-16 h-16 bg-blue-600 rounded-full shadow-elevated flex items-center justify-center hover:scale-110 hover:shadow-2xl transition-all duration-300">
            <Phone className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>
          
          {/* Pulso animado */}
          <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-20" />
        </div>

        {/* Tooltip - visible al hacer hover */}
        <div className={`hidden md:block bg-white text-charcoal px-4 py-2 rounded-lg shadow-lg font-medium text-sm transition-opacity duration-300 ${
          showCallTooltip ? 'opacity-100' : 'opacity-0'
        }`}>
          Llamar Ahora
        </div>
      </a>
    </>
  );
};

export default WhatsAppFloat;
