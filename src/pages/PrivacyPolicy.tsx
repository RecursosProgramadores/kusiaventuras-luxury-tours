import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, Lock, Eye, Database, UserCheck, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 pt-32 pb-20">
        <div className="container-luxury">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Política de Privacidad
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              En Kusiaventuras valoramos y protegemos tu privacidad. Conoce cómo recopilamos, 
              usamos y protegemos tu información personal.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Última actualización: Enero 2026
            </p>
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Sección 1 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    1. Información que Recopilamos
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Para brindarte nuestros servicios de turismo de lujo, recopilamos la siguiente información:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li><strong>Información de contacto:</strong> nombre completo, correo electrónico, número de teléfono</li>
                      <li><strong>Información de viaje:</strong> preferencias de destino, fechas de viaje, número de personas</li>
                      <li><strong>Información de comunicación:</strong> mensajes enviados a través de WhatsApp, formularios de contacto o correo electrónico</li>
                      <li><strong>Información técnica:</strong> dirección IP, tipo de navegador, páginas visitadas en nuestro sitio web</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 2 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Eye className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    2. Cómo Usamos tu Información
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Utilizamos tu información personal para:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Diseñar y personalizar tu experiencia de viaje según tus preferencias</li>
                      <li>Comunicarnos contigo sobre tus consultas, reservas y servicios</li>
                      <li>Procesar tus reservas y coordinar los servicios de tu tour privado</li>
                      <li>Enviarte información relevante sobre destinos, promociones y novedades (solo si aceptas)</li>
                      <li>Mejorar nuestro sitio web y servicios basándonos en tu experiencia</li>
                      <li>Cumplir con obligaciones legales y regulatorias del sector turístico</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 3 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    3. Protección de tu Información
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Implementamos medidas de seguridad para proteger tu información:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Almacenamiento seguro de datos con acceso restringido</li>
                      <li>Uso de conexiones cifradas (HTTPS) para proteger la transmisión de datos</li>
                      <li>Capacitación de nuestro personal en protección de datos personales</li>
                      <li>Actualización constante de nuestros sistemas de seguridad</li>
                      <li>No compartimos tu información con terceros sin tu consentimiento, excepto cuando sea necesario para prestarte el servicio (hoteles, transporte, etc.)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 4 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    4. Cookies y Tecnologías Similares
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Nuestro sitio web puede utilizar cookies para mejorar tu experiencia de navegación. Las cookies son pequeños archivos que se almacenan en tu dispositivo y nos ayudan a:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Recordar tus preferencias de navegación</li>
                      <li>Analizar el tráfico y uso del sitio web</li>
                      <li>Mejorar la funcionalidad del sitio</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Puedes configurar tu navegador para rechazar cookies, aunque esto puede afectar algunas funcionalidades del sitio.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 5 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <UserCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    5. Tus Derechos
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Como usuario, tienes los siguientes derechos sobre tu información personal:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li><strong>Acceso:</strong> Solicitar una copia de la información que tenemos sobre ti</li>
                      <li><strong>Rectificación:</strong> Corregir información inexacta o incompleta</li>
                      <li><strong>Eliminación:</strong> Solicitar la eliminación de tus datos personales</li>
                      <li><strong>Oposición:</strong> Oponerte al procesamiento de tus datos para ciertos fines</li>
                      <li><strong>Portabilidad:</strong> Recibir tus datos en un formato estructurado</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Para ejercer cualquiera de estos derechos, contáctanos a través de nuestros correos electrónicos o WhatsApp.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 6 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    6. Compartir Información con Terceros
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Solo compartimos tu información con terceros cuando es necesario para prestarte nuestros servicios:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Hoteles y alojamientos para realizar reservas</li>
                      <li>Empresas de transporte turístico</li>
                      <li>Restaurantes y proveedores de experiencias gastronómicas</li>
                      <li>Guías turísticos locales certificados</li>
                      <li>Autoridades gubernamentales cuando sea requerido por ley</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Todos nuestros proveedores están comprometidos con la protección de tu privacidad y manejan tu información de manera confidencial.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 7 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    7. Retención de Datos
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Conservamos tu información personal solo durante el tiempo necesario para cumplir con los fines descritos en esta política o según lo requiera la legislación peruana vigente en materia turística y tributaria.
                    </p>
                    <p className="text-muted-foreground">
                      Una vez que la información ya no sea necesaria, la eliminaremos de forma segura o la anonimizaremos.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 8 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    8. Cambios a esta Política
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Nos reservamos el derecho de actualizar esta Política de Privacidad en cualquier momento. Te notificaremos sobre cambios significativos publicando la nueva política en nuestro sitio web con la fecha de actualización.
                    </p>
                    <p className="text-muted-foreground">
                      Te recomendamos revisar esta página periódicamente para estar al tanto de cualquier cambio.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section className="bg-primary/5 rounded-2xl p-8 mt-12">
              <h2 className="font-display text-2xl font-bold mb-4 text-center">
                ¿Tienes preguntas sobre tu privacidad?
              </h2>
              <p className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
                Si tienes alguna pregunta sobre esta Política de Privacidad o sobre cómo manejamos tu información personal, no dudes en contactarnos:
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="text-center">
                  <p className="text-sm font-semibold mb-1">Correo electrónico:</p>
                  <a href="mailto:kusiaventuras@gmail.com" className="text-primary hover:underline">
                    kusiaventuras@gmail.com
                  </a>
                </div>
                <div className="hidden md:block w-px h-12 bg-border"></div>
                <div className="text-center">
                  <p className="text-sm font-semibold mb-1">WhatsApp:</p>
                  <a href="https://wa.me/+51959616986" className="text-primary hover:underline">
                    +51 959 616 986
                  </a>
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
