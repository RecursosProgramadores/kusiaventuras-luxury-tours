import { ArrowRight } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51959616986?text=Hola,%20quiero%20iniciar%20mi%20consulta%20gratuita%20para%20planear%20mi%20viaje";

const steps = [
  {
    number: "01",
    title: "USTED PREGUNTA",
    description: "Cuéntenos sus sueños de viaje. A través de WhatsApp o correo, iniciamos una conversación personalizada para conocer sus expectativas y preferencias.",
    color: "text-amber-600",
    bgColor: "bg-amber-50"
  },
  {
    number: "02",
    title: "RECIBA SU COTIZACIÓN GRATUITA",
    description: "Sin compromisos ni tarifas ocultas. Le enviamos una propuesta detallada y personalizada, adaptada completamente a sus necesidades y presupuesto.",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50"
  },
  {
    number: "03",
    title: "REFINAMOS JUNTOS",
    description: "Trabajamos juntos hasta lograr la perfección. Ajustamos cada detalle del itinerario hasta que se sienta 100% cómodo y seguro con su viaje.",
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    number: "04",
    title: "TÚ VIAJAS",
    description: "Con total confianza y soporte 24/7. Nosotros nos encargamos de cada detalle mientras usted disfruta de una experiencia extraordinaria e inolvidable.",
    color: "text-[#003468]",
    bgColor: "bg-blue-50"
  }
];

const ProcessSection = () => {
  return (
    <section id="proceso" className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-[1920px] mx-auto px-4">
        
        {/* Título Principal compacto */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 tracking-wide leading-tight">
            SU VIAJE HACIA UN VIAJE EXTRAORDINARIO
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-3"></div>
        </div>

        {/* Grid de Pasos optimizado */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-10">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative group"
            >
              {/* Card compacta */}
              <div className="bg-white p-5 md:p-6 shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                
                {/* Número grande optimizado */}
                <div className={`mb-4 ${step.bgColor} p-3 inline-flex items-center justify-center w-16 h-16`}>
                  <span className={`text-4xl font-bold ${step.color}`}>
                    {step.number}
                  </span>
                </div>
                
                {/* Título compacto */}
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 tracking-wide leading-tight">
                  {step.title}
                </h3>
                
                {/* Descripción */}
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed flex-grow">
                  {step.description}
                </p>

                {/* Línea decorativa al hover */}
                <div className={`h-1 ${step.color.replace('text-', 'bg-')} w-0 group-hover:w-full transition-all duration-500 mt-4`}></div>
              </div>

              {/* Conector entre pasos (desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(100%+0.5rem)] w-5 z-0">
                  <ArrowRight className="text-gray-300" size={20} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action compacto */}
        <div className="text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#003468] text-white font-bold text-xs uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Comience Su Consulta Gratuita
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Mensaje de confianza */}
        <p className="text-center text-gray-500 text-xs md:text-sm mt-5">
          Sin compromisos • Asesoría personalizada • Respuesta en 24 horas
        </p>
      </div>
    </section>
  );
};

export default ProcessSection;
