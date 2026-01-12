import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const WHATSAPP_URL = "https://wa.me/+51959616986?text=Hola,%20quiero%20información%20sobre%20tours%20privados";
const PHONE_NUMBER = "+51 959 616 986";
const EMAIL = "kusiaventuras@gmail.com";
const EMAIL_ADMIN = "adm.albertofernandez@gmail.com";
const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/kusiaventuras",
  instagram: "https://instagram.com/kusiaventuras",
  youtube: "https://youtube.com/kusiaventuras"
};

const navLinks = [
  { name: 'Tours', href: '#destinos' },
  { name: '¿Cómo viajas?', href: '#servicios' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Blogs', href: '#blogs' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Detectar si estamos en la página principal o en una página de detalle
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (!isHomePage) {
      // Si no estamos en la home, navegar primero a la home y luego hacer scroll
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Si estamos en la home, hacer scroll directo
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (!isHomePage) {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
    >
      {/* Top Bar - Contact & Social - Solo visible cuando NO hay scroll */}
      <div className={`bg-gradient-to-r from-gray-900 to-black border-b border-amber-500/30 transition-all duration-300 ${
        isScrolled ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-20 py-2.5 opacity-100'
      }`}>
        <div className="container-luxury flex items-center justify-between text-sm">
          {/* Left - Contact Info */}
          <div className="flex items-center gap-4 md:gap-6">
            <a 
              href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-gray-300 hover:text-amber-500 transition-colors font-medium"
            >
              <Phone size={16} className="text-amber-500" />
              <span className="hidden sm:inline">{PHONE_NUMBER}</span>
            </a>
            <a 
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 text-gray-300 hover:text-amber-500 transition-colors font-medium"
            >
              <Mail size={16} className="text-amber-500" />
              <span className="hidden md:inline">{EMAIL}</span>
            </a>
          </div>

          {/* Right - Social Media */}
          <div className="flex items-center gap-4">
            <a 
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors p-1"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a 
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-pink-500 transition-colors p-1"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a 
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
              aria-label="YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header - Logo & Navigation */}
      <div className={`bg-white transition-all duration-300 ${
        isScrolled ? 'shadow-lg shadow-gray-300/50 py-3' : 'py-5'
      }`}>
        <div className="container-luxury flex items-center justify-between">
          {/* Logo */}
          <a 
            href="/" 
            onClick={handleLogoClick}
            className="transition-all hover:opacity-90 duration-300 px-3 py-1.5 rounded"
          >
            <img 
              src="/images/logokusi.jpg" 
              alt="Kusiaventuras" 
              className="h-10 md:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="text-black hover:bg-amber-500 hover:text-black transition-all duration-300 font-bold text-[13px] uppercase tracking-wider px-4 py-2 rounded"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-black font-bold text-xs uppercase tracking-widest hover:bg-amber-600 hover:scale-105 transition-all duration-300 transform"
          >
            <MessageCircle size={18} />
            Contáctanos
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-black hover:text-amber-500 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-full bg-gradient-to-b from-gray-900 to-black backdrop-blur-md shadow-lg border-t border-amber-500/30 transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="container-luxury py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="text-lg font-bold bg-white text-black hover:bg-amber-500 transition-all duration-300 border-b border-gray-200 pb-3 pt-3 px-4 uppercase tracking-wider shadow-md"
            >
              {link.name}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300 justify-center mt-4"
          >
            <MessageCircle size={20} />
            Contáctanos por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
