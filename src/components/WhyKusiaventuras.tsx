import { Award, FileText, Ban, Clock, UserCheck } from 'lucide-react';

const benefits = [
  { icon: Award, label: "Expertos premiados" },
  { icon: FileText, label: "Cotizaciones sin obligación" },
  { icon: Ban, label: "Sin fees de planeación" },
  { icon: Clock, label: "Soporte 24/7" },
  { icon: UserCheck, label: "Guías expertos" }
];

const WhyKusiaventuras = () => {
  return (
    <section className="py-12 md:py-16 bg-warm-gray border-y border-border">
      <div className="container-luxury">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="flex items-center gap-3 group"
            >
              <benefit.icon size={22} className="text-primary" />
              <span className="text-charcoal font-medium text-sm whitespace-nowrap">
                {benefit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyKusiaventuras;
