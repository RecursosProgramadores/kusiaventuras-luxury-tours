import { MessageCircle, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51999999999?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-luxury py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-3xl font-bold mb-4">Kusiaventuras</h3>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              10 años creando viajes privados memorables en Perú. Tu privacidad, seguridad 
              y confort son nuestra prioridad. Viaja a tu manera, solo con quienes tú elijas.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={20} />
              Contáctanos por WhatsApp
            </a>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80 text-sm">
                  Lima, Perú
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0" />
                <a href="tel:+51999999999" className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors">
                  +51 999 999 999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0" />
                <a href="mailto:info@kusiaventuras.com" className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors">
                  info@kusiaventuras.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg mb-6">Enlaces</h4>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#destinos" className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors">
                  Destinos
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors">
                  Galería
                </a>
              </li>
              <li>
                <a href="#blog" className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#sobre-nosotros" className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors">
                  Sobre Nosotros
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-luxury py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Kusiaventuras. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
