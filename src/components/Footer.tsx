import { MessageCircle, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

const WHATSAPP_URL = "https://wa.me/+51959616986?text=Hola,%20quiero%20información%20sobre%20tours%20privados";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-primary text-primary-foreground">
      {/* Main Footer - 4 Columnas */}
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          
          {/* COLUMNA 1 - Marca y Confianza */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="mb-4">
                <img 
                  src="/images/kusi.png" 
                  alt="Kusiaventuras" 
                  className="h-16 w-auto object-contain"
                />
              </div>
              <p className="text-primary-foreground/85 text-base leading-relaxed text-left">
                <strong className="font-semibold">10 años</strong> creando viajes privados memorables en Perú. 
                Tu privacidad, seguridad y confort son nuestra prioridad.
              </p>
            </div>

            {/* Botón WhatsApp destacado */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 mb-6"
            >
              <MessageCircle size={20} />
              <span className="font-medium">WhatsApp</span>
            </a>

            {/* Libro de Reclamaciones */}
            <div className="mt-6">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScSNtaaxyW_9xqKfoFBjrez8do44OaeEgd93huYhvdU4C9Hhw/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-all duration-300 hover:scale-105 hover:opacity-90"
                aria-label="Libro de Reclamaciones"
              >
                <img 
                  src="/images/libroreclamaciones.jpeg" 
                  alt="Libro de Reclamaciones" 
                  className="w-48 h-auto rounded-lg shadow-md"
                />
              </a>
            </div>
          </div>

          {/* COLUMNA 2 - Contacto */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6 text-primary-foreground">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-primary-foreground/70 group-hover:text-primary-foreground transition-colors" />
                <div>
                  <p className="text-primary-foreground/90 font-medium">Lima, Perú</p>
                </div>
              </li>
              
              <li className="flex items-start gap-3 group">
                <Phone size={20} className="mt-1 flex-shrink-0 text-primary-foreground/70 group-hover:text-primary-foreground transition-colors" />
                <div>
                  <a 
                    href="tel:+51959616986" 
                    className="text-primary-foreground/90 hover:text-primary-foreground transition-colors font-medium"
                  >
                    +51 959 616 986
                  </a>
                  <p className="text-primary-foreground/60 text-sm mt-0.5">WhatsApp disponible</p>
                </div>
              </li>
              
              <li className="flex items-start gap-3 group">
                <Mail size={20} className="mt-1 flex-shrink-0 text-primary-foreground/70 group-hover:text-primary-foreground transition-colors" />
                <div className="flex flex-col gap-2">
                  <a 
                    href="mailto:kusiaventuras@gmail.com" 
                    className="text-primary-foreground/90 hover:text-primary-foreground transition-colors font-medium break-words"
                  >
                    kusiaventuras@gmail.com
                  </a>
                  <a 
                    href="mailto:adm.albertofernandez@gmail.com" 
                    className="text-primary-foreground/75 hover:text-primary-foreground transition-colors text-sm break-words"
                  >
                    adm.albertofernandez@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3 - Enlaces de Navegación */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6 text-primary-foreground">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#inicio" 
                  className="text-primary-foreground/85 hover:text-primary-foreground transition-all duration-200 inline-flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40 group-hover:bg-primary-foreground group-hover:w-2 transition-all"></span>
                  Inicio
                </a>
              </li>
              <li>
                <a 
                  href="#destinos" 
                  className="text-primary-foreground/85 hover:text-primary-foreground transition-all duration-200 inline-flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40 group-hover:bg-primary-foreground group-hover:w-2 transition-all"></span>
                  Destinos
                </a>
              </li>
              <li>
                <a 
                  href="#galeria" 
                  className="text-primary-foreground/85 hover:text-primary-foreground transition-all duration-200 inline-flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40 group-hover:bg-primary-foreground group-hover:w-2 transition-all"></span>
                  Galería
                </a>
              </li>
              <li>
                <a 
                  href="#blog" 
                  className="text-primary-foreground/85 hover:text-primary-foreground transition-all duration-200 inline-flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40 group-hover:bg-primary-foreground group-hover:w-2 transition-all"></span>
                  Blog
                </a>
              </li>
              <li>
                <a 
                  href="#sobre-nosotros" 
                  className="text-primary-foreground/85 hover:text-primary-foreground transition-all duration-200 inline-flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40 group-hover:bg-primary-foreground group-hover:w-2 transition-all"></span>
                  Sobre Nosotros
                </a>
              </li>
            </ul>

            {/* Redes Sociales */}
            <div className="mt-8">
              <h5 className="text-primary-foreground/90 font-semibold mb-4 text-sm uppercase tracking-wider">Síguenos</h5>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/kusiaventuras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 hover:scale-110 transition-all duration-200"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://instagram.com/kusiaventuras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 hover:scale-110 transition-all duration-200"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://youtube.com/kusiaventuras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 hover:scale-110 transition-all duration-200"
                  aria-label="YouTube"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* COLUMNA 4 - Certificaciones y Confianza */}
          <div>
            <h4 className="font-display text-xl font-bold mb-6 text-primary-foreground text-left">Certificaciones</h4>
            <div className="space-y-6">
              <div>
                <img 
                  src="/images/agencialogo.jpg" 
                  alt="Agencia de Viajes y Turismo Registrada" 
                  className="w-32 md:w-40 h-auto object-contain object-left mx-auto md:mx-0"
                />
              </div>
              <div>
                <img 
                  src="/images/minceturlogo.jpg" 
                  alt="MINCETUR - Ministerio de Comercio Exterior y Turismo" 
                  className="w-24 md:w-32 h-auto object-contain object-left mx-auto md:mx-0"
                />
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-primary-foreground/10">
              <p className="text-primary-foreground/70 text-sm leading-relaxed text-left">
                <strong className="text-primary-foreground/90 font-semibold">Agencia autorizada</strong> por el Ministerio de Comercio Exterior y Turismo del Perú.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Enlaces Legales y Copyright */}
      <div className="border-t border-primary-foreground/10 bg-primary/50">
        <div className="container-luxury py-6">
          <div className="flex flex-col items-center gap-4">
            {/* Copyright y Enlaces Legales */}
            <div className="flex flex-col md:flex-row items-center gap-3 text-sm">
              <p className="text-primary-foreground/70">
                © {currentYear} <span className="font-semibold">Kusiaventuras</span>. Todos los derechos reservados.
              </p>
              <div className="flex items-center gap-3">
                <span className="hidden md:inline text-primary-foreground/40">|</span>
                <a 
                  href="/politica-privacidad" 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors font-medium"
                >
                  Política de Privacidad
                </a>
                <a 
                  href="/terminos-uso" 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors font-medium"
                >
                  Términos de Uso
                </a>
              </div>
            </div>

            {/* Desarrollado por */}
            <div>
              <a
                href="https://wa.me/+51949992147?text=Hola%20Fly%2C%20vengo%20de%20Kusiaventuras%2C%20estoy%20interesado%20en%20crear%20mi%20p%C3%A1gina%20web%20profesional"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-primary-foreground/60 hover:text-primary-foreground transition-colors group text-base"
              >
                <span className="font-semibold">Desarrollado por</span>
                <img 
                  src="/images/logo.svg" 
                  alt="Fly Web Design" 
                  className="h-7 w-auto opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
