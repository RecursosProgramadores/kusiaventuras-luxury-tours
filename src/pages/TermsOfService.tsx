import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, CheckCircle, AlertCircle, Users, Calendar, CreditCard } from 'lucide-react';

const TermsOfService = () => {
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
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Términos de Uso
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Conoce los términos y condiciones que rigen el uso de nuestros servicios 
              de tours privados de lujo en Perú.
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
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    1. Aceptación de los Términos
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Al acceder y utilizar el sitio web de Kusiaventuras, así como al contratar nuestros servicios de tours privados, aceptas estar sujeto a estos Términos de Uso y a todas las leyes aplicables.
                    </p>
                    <p className="text-muted-foreground">
                      Si no estás de acuerdo con alguno de estos términos, por favor no uses nuestro sitio web ni contrates nuestros servicios.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 2 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    2. Servicios Ofrecidos
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Kusiaventuras ofrece servicios de turismo privado y personalizado en Perú, incluyendo:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Tours privados a diversos destinos en Perú</li>
                      <li>Planificación y diseño de itinerarios personalizados</li>
                      <li>Coordinación de transporte, alojamiento y actividades</li>
                      <li>Guías turísticos certificados y especializados</li>
                      <li>Experiencias gastronómicas y culturales exclusivas</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Todos nuestros servicios están sujetos a disponibilidad y pueden variar según la temporada, condiciones climáticas y circunstancias operativas.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 3 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    3. Reservas y Confirmaciones
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      <strong>Proceso de reserva:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Las reservas se realizan mediante consulta previa vía WhatsApp, correo electrónico o formulario web</li>
                      <li>Nuestro equipo te proporcionará un itinerario detallado y presupuesto personalizado</li>
                      <li>La reserva se confirma una vez recibido el pago del depósito acordado</li>
                      <li>Recibirás un correo de confirmación con todos los detalles de tu tour</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      <strong>Importante:</strong> Las reservas están sujetas a disponibilidad. Te recomendamos reservar con la mayor anticipación posible, especialmente para temporada alta.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 4 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <CreditCard className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    4. Precios y Pagos
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      <strong>Política de precios:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Todos los precios son personalizados según el itinerario diseñado</li>
                      <li>Los precios incluyen los servicios especificados en el itinerario confirmado</li>
                      <li>Los precios pueden variar según temporada, número de personas y servicios adicionales</li>
                      <li>Se requiere un depósito del porcentaje acordado para confirmar la reserva</li>
                      <li>El pago final debe realizarse antes del inicio del tour</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      <strong>Formas de pago:</strong> Transferencia bancaria, depósito bancario, pagos electrónicos (Yape, Plin) u otros métodos coordinados previamente.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 5 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <AlertCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    5. Cancelaciones y Cambios
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      <strong>Cancelaciones por parte del cliente:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Con más de 30 días de anticipación: Devolución del 80% del depósito</li>
                      <li>Entre 15 y 30 días: Devolución del 50% del depósito</li>
                      <li>Menos de 15 días: No se realizan devoluciones</li>
                      <li>Gastos no reembolsables (boletos, reservas confirmadas) serán descontados en todos los casos</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      <strong>Cambios de fecha:</strong> Permitidos según disponibilidad, pueden aplicar cargos adicionales según el momento de la solicitud.
                    </p>
                    <p className="text-muted-foreground mt-4">
                      <strong>Cancelaciones por Kusiaventuras:</strong> En caso de fuerza mayor o circunstancias excepcionales, nos reservamos el derecho de cancelar o modificar tours. En estos casos, ofreceremos fechas alternativas o reembolso completo.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 6 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    6. Responsabilidades del Cliente
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Como cliente de Kusiaventuras, te comprometes a:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Proporcionar información precisa y completa al momento de la reserva</li>
                      <li>Presentarte puntualmente en los puntos de encuentro acordados</li>
                      <li>Portar documentos de identidad válidos durante todo el tour</li>
                      <li>Seguir las indicaciones de los guías y personal de Kusiaventuras</li>
                      <li>Respetar las normas locales, sitios turísticos y áreas naturales visitadas</li>
                      <li>Informar sobre condiciones médicas o necesidades especiales relevantes</li>
                      <li>Contar con un seguro de viaje adecuado (recomendado)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 7 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <AlertCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    7. Limitación de Responsabilidad
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Kusiaventuras actúa como coordinador de servicios turísticos y no se hace responsable por:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Pérdida o daño de objetos personales durante el tour</li>
                      <li>Accidentes o lesiones derivadas de actividades fuera del itinerario acordado</li>
                      <li>Retrasos o cambios en servicios de terceros (aerolíneas, hoteles, etc.)</li>
                      <li>Eventos de fuerza mayor (desastres naturales, disturbios civiles, pandemias, etc.)</li>
                      <li>Consecuencias de no seguir las indicaciones del personal y guías</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Recomendamos encarecidamente contratar un seguro de viaje que cubra cancelaciones, emergencias médicas y pérdida de equipaje.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 8 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    8. Uso del Sitio Web
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Al usar nuestro sitio web, aceptas:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>No usar el sitio para fines ilegales o no autorizados</li>
                      <li>No interferir con la seguridad o funcionamiento del sitio</li>
                      <li>No copiar, reproducir o distribuir contenido sin autorización</li>
                      <li>Respetar los derechos de propiedad intelectual de Kusiaventuras</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Todo el contenido del sitio (textos, imágenes, logos) es propiedad de Kusiaventuras y está protegido por leyes de propiedad intelectual.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 9 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    9. Política de Privacidad
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      El manejo de tu información personal está regido por nuestra Política de Privacidad, que forma parte integral de estos Términos de Uso.
                    </p>
                    <p className="text-muted-foreground">
                      Te invitamos a leer nuestra <a href="/politica-privacidad" className="text-primary hover:underline font-semibold">Política de Privacidad</a> para conocer cómo recopilamos, usamos y protegemos tu información.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 10 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    10. Modificaciones de los Términos
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Nos reservamos el derecho de modificar estos Términos de Uso en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web.
                    </p>
                    <p className="text-muted-foreground">
                      Es tu responsabilidad revisar periódicamente estos términos. El uso continuado del sitio después de los cambios constituye tu aceptación de los nuevos términos.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 11 */}
            <section className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    11. Ley Aplicable y Jurisdicción
                  </h2>
                  <div className="prose prose-neutral max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Estos Términos de Uso se rigen por las leyes de la República del Perú. Cualquier disputa relacionada con estos términos será resuelta en las cortes de Lima, Perú.
                    </p>
                    <p className="text-muted-foreground">
                      Kusiaventuras opera con autorización del MINCETUR (Ministerio de Comercio Exterior y Turismo) y cumple con todas las regulaciones turísticas aplicables en el Perú.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section className="bg-primary/5 rounded-2xl p-8 mt-12">
              <h2 className="font-display text-2xl font-bold mb-4 text-center">
                ¿Tienes dudas sobre nuestros términos?
              </h2>
              <p className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
                Si tienes preguntas sobre estos Términos de Uso o necesitas aclaraciones sobre nuestros servicios, contáctanos:
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="text-center">
                  <p className="text-sm font-semibold mb-1">Correos electrónicos:</p>
                  <div className="flex flex-col gap-1">
                    <a href="mailto:kusiaventuras@gmail.com" className="text-primary hover:underline">
                      kusiaventuras@gmail.com
                    </a>
                    <a href="mailto:adm.albertofernandez@gmail.com" className="text-primary hover:underline text-sm">
                      adm.albertofernandez@gmail.com
                    </a>
                  </div>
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

export default TermsOfService;
