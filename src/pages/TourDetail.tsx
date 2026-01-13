import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { X, MessageCircle, Clock, MapPin, Users, Calendar } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import PopularTours from '@/components/PopularTours';

const WHATSAPP_BASE = "https://wa.me/+51959616986?text=";

interface TourItinerary {
  day: number;
  title: string;
  description: string;
}

interface TourAdditionalInfo {
  blocks: {
    image: string;
    title: string;
    description: string;
  }[];
}

interface FullDayOption {
  available: boolean;
  description: string;
}

interface TourData {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  price: string;
  location: string;
  groupSize: string;
  guide: string;
  images: string[];
  itinerary: TourItinerary[];
  includedServices: string[];
  fullDayOption: FullDayOption;
  philosophy: string;
  additionalInfo: TourAdditionalInfo;
}

const tourData: Record<string, TourData> = {
  'paracas-ica': {
    id: 1,
    slug: 'paracas-ica',
    title: "Paracas & Ica",
    subtitle: "Experiencia privada sugerida",
    duration: "2 días / 1 noche",
    description: "Naturaleza, cultura, aventura y descanso en un solo viaje",
    price: "350",
    location: "Paracas - Ica",
    groupSize: "Grupos privados",
    guide: "Guía especializado incluido",
    images: [
      "/images/paracaz-ica/islas ballestas paracas.jpg",
      "/images/paracaz-ica/ballestas - paracas.jpg",
      "/images/paracaz-ica/mirador paracas.jpg",
      "/images/paracaz-ica/reserva nacional paracas.jpg",
      "/images/paracaz-ica/reserva nacinal paracas II.jpg",
      "/images/paracaz-ica/paseo en bugguie.jpg",
      "/images/paracaz-ica/tubulares ica.jpg",
      "/images/paracaz-ica/traslados hotel paracas.jpg"
    ],
    itinerary: [
      {
        day: 1,
        title: "LIMA – PARACAS – ISLAS BALLESTAS – RESERVA NACIONAL",
        description: "🌅 SALIDA TEMPRANA DESDE LIMA\nRecojo privado desde tu hotel o aeropuerto. Viaje cómodo y seguro hacia el sur.\n\n🐧 ISLAS BALLESTAS | VIDA MARINA\nNavegación guiada por las islas. Observa lobos marinos, pingüinos de Humboldt y aves en su hábitat natural. Aprecia el enigmático Candelabro desde el mar.\n\n🏜️ RESERVA NACIONAL DE PARACAS\nDesierto que se encuentra con el océano. Miradores naturales, playas de arena roja y paisajes únicos para fotografías.\n\n🍽️ ALMUERZO EN RESTAURANTE LOCAL\n\n⚡ TARDE LIBRE | ACTIVIDADES OPCIONALES\n• Kayak en la bahía\n• Paddle board\n• Paseo en cuatrimoto\n• Caminatas costeras\n\n🏨 TRASLADO A HOTEL EN PARACAS O ICA\nHospedaje gestionado según tu preferencia de confort."
      },
      {
        day: 2,
        title: "PARACAS – ICA – HUACACHINA – VIÑEDOS – LIMA",
        description: "🍷 RUTA DEL PISCO Y EL VINO\nVisita a viñedo tradicional (Tacama). Conoce el proceso de elaboración del pisco peruano y degustación incluida.\n\n🧙 PARQUE DE LAS BRUJAS DE CACHICHE\nMisticismo, leyendas y tradición cultural de Ica.\n\n🏝️ OASIS DE LA HUACACHINA\nParaíso natural en medio del desierto. Tiempo para pasear, relajarse y contemplar.\n\n🏄 AVENTURA EN LAS DUNAS (OPCIONAL)\n• Tubulares por las dunas\n• Sandboard\n\n🍽️ ALMUERZO EN RESTAURANTE LOCAL\n\n🚗 RETORNO PRIVADO A LIMA\nLlegada aproximada tarde-noche."
      }
    ],
    includedServices: [
      "Movilidad turística privada (ida y retorno)",
      "Recojo desde hotel o aeropuerto",
      "Guía turístico profesional",
      "Asistencia permanente durante todo el viaje",
      "Gestión de hotel según requerimiento del cliente",
      "Tours mencionados",
      "Coordinación de alimentos y actividades"
    ],
    fullDayOption: {
      available: true,
      description: "Sí. Paracas e Ica también pueden realizarse en modalidad Full Day privado, ideal para viajeros con poco tiempo, manteniendo las experiencias principales: Islas Ballestas, Reserva Nacional, Huacachina y viñedos."
    },
    philosophy: "Este itinerario es una propuesta sugerida. En Kusiaventuras, cada viaje puede adaptarse totalmente a tus expectativas, ritmo y presupuesto, porque creemos que no todos viajan igual.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/paracaz-ica/islas ballestas paracas.jpg",
          title: "Islas Ballestas: Encuentro con la vida marina",
          description: "Las Islas Ballestas son uno de los destinos naturales más impresionantes de la costa peruana. Durante la navegación, podrás observar de cerca lobos marinos, pingüinos de Humboldt y una gran variedad de aves guaneras en su hábitat natural. Este recorrido es ideal para amantes de la naturaleza y la fotografía, ofreciendo paisajes únicos donde el océano Pacífico muestra toda su biodiversidad."
        },
        {
          image: "/images/paracaz-ica/reserva nacional paracas.jpg",
          title: "Reserva Nacional de Paracas: Desierto y mar en perfecta armonía",
          description: "La Reserva Nacional de Paracas es un área protegida donde el desierto costero se encuentra con el mar, creando paisajes de belleza incomparable. Aquí visitaremos miradores naturales con vistas panorámicas espectaculares, playas de arena roja y formaciones rocosas esculpidas por el viento y las olas. Un destino perfecto para quienes buscan tranquilidad, naturaleza y fotografías memorables."
        },
        {
          image: "/images/paracaz-ica/paseo en bugguie.jpg",
          title: "Huacachina: Oasis de aventura en el desierto",
          description: "El oasis de Huacachina es un verdadero paraíso en medio de las dunas de Ica. Aquí podrás vivir la adrenalina de los paseos en tubulares y sandboard, o simplemente disfrutar de la tranquilidad del oasis rodeado de palmeras. Es el equilibrio perfecto entre aventura y relajación, ideal para todo tipo de viajeros que buscan experiencias únicas en el sur peruano."
        }
      ]
    }
  },
  'nazca-ica': {
    id: 2,
    slug: 'nazca-ica',
    title: "Nazca – Ica",
    subtitle: "Experiencia privada sugerida",
    duration: "2 días / 1 noche",
    description: "Misterio ancestral, tradición viva y descanso en el desierto",
    price: "380",
    location: "Nazca - Ica",
    groupSize: "Grupos privados",
    guide: "Guía especializado incluido",
    images: [
      "/images/nazca - ica/011b6389-ca47-47a7-a8de-d3020072b7d3.jpg",
      "/images/nazca - ica/03a3eeb7-9d48-4c35-9cad-4d703f26231d.jpg",
      "/images/nazca - ica/856e2c0e-2a1c-4d75-a743-65bc198bc759.jpg",
      "/images/nazca - ica/b353eacf-7920-4ecb-8f91-591fad561057.jpg",
      "/images/nazca - ica/f1def974-3cba-4331-a6dd-54e188865886.jpg",
      "/images/nazca - ica/f8e25532-5a41-408e-83a9-33343c5da623.jpg",
      "/images/nazca - ica/011b6389-ca47-47a7-a8de-d3020072b7d3.jpg",
      "/images/nazca - ica/03a3eeb7-9d48-4c35-9cad-4d703f26231d.jpg"
    ],
    itinerary: [
      {
        day: 1,
        title: "LIMA – NAZCA",
        description: "VIAJE ANTICIPADO Y DESCANSO ESTRATÉGICO\n\nPara garantizar una experiencia cómoda y sin apuros, Kusiaventuras recomienda iniciar el viaje la noche anterior 11pm o muy temprano 1:00 am por la madrugada, en movilidad turística privada, con recojo desde hotel o aeropuerto.\n\nDurante el trayecto, nuestro equipo acompaña y asiste en todo momento, cuidando cada detalle del viaje.\n\nLlegada a Nazca por la mañana 8:00 am y traslado al hotel previamente seleccionado, según el nivel de confort solicitado por el cliente. Tiempo para descanso ligero y desayuno.\n\n CULTURA Y LEGADO ANCESTRAL DE NAZCA\n\nIniciamos el recorrido visitando:\n• Museo María Reiche, donde conoceremos la historia, simbolismo y estudios científicos de las Líneas de Nazca.\n• Centro artesanal local, para apreciar el arte tradicional y técnicas heredadas de la cultura Nazca.\n\n SOBREVUELO A LAS LÍNEAS DE NAZCA (opcional – no incluido)\n\nKusiaventuras no opera vuelos, pero brinda asistencia y coordinación para la reserva del sobrevuelo con aerolíneas certificadas y confiables, cumpliendo los estándares de seguridad vigentes.\n\nNuestro equipo acompaña al cliente en todo el proceso logístico:\n horarios\n traslado al aeródromo\n coordinación previa\n\nEl sobrevuelo permite apreciar figuras icónicas como el colibrí, el mono, la araña y el astronauta, una de las experiencias más impactantes del Perú.\n\n ACUEDUCTOS DE CANTALLOC\n\nLuego del sobrevuelo, visitamos los Acueductos de Cantalloc, una impresionante obra de ingeniería hidráulica preincaica que aún funciona, demostrando el alto conocimiento ancestral de esta civilización.\n\nAlmuerzo en restaurante local recomendado.\n\nPor la tarde, salida rumbo a Ica en movilidad privada. Llegada, check-in en hotel y descanso."
      },
      {
        day: 2,
        title: "ICA – TRADICIÓN, DESIERTO Y OASIS",
        description: "Después del desayuno, iniciamos el recorrido por:\n\nParque de las Brujas de Cachiche, símbolo de tradición oral, misticismo e identidad iqueña.\n\nContinuamos hacia un viñedo tradicional, como Tacama o similar, donde conoceremos el proceso de elaboración del vino y pisco, con degustación guiada (opcional).\n\n OASIS DE LA HUACACHINA\n\nLlegamos al famoso Oasis de la Huacachina, un lugar único en Sudamérica. Tiempo libre para caminar, relajarse y, para quienes lo deseen, realizar actividades de aventura:\n• Tubulares\n• Sandboard\n\nAlmuerzo en restaurante local con vista al oasis o en la ciudad de Ica.\n\nPor la tarde, retorno en movilidad privada hacia Lima, con llegada aproximada por la noche. (11:00 pm)"
      }
    ],
    includedServices: [
      "Movilidad turística privada (todo el recorrido)",
      "Recojo desde hotel o aeropuerto",
      "Guía turístico profesional",
      "Asistencia permanente durante todo el viaje",
      "Gestión de hotel según preferencia del cliente",
      "Coordinación de alimentos y tiempos de descanso",
      "Asistencia para reserva de sobrevuelo (opcional)"
    ],
    fullDayOption: {
      available: false,
      description: "No, Kusiaventuras recomienda 2 días / 1 noche para una experiencia más cómoda, segura y completa, especialmente para familias y viajeros exigentes."
    },
    philosophy: "Cada itinerario es una base sugerida. En Kusiaventuras, el viaje se adapta a tu ritmo, intereses y expectativas, porque entendemos que viajar bien no es correr, es disfrutar.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/nazca - ica/011b6389-ca47-47a7-a8de-d3020072b7d3.jpg",
          title: "Líneas de Nazca: Misterio desde el cielo",
          description: "Las Líneas de Nazca son uno de los enigmas arqueológicos más fascinantes del mundo. Desde el aire, podrás apreciar las gigantescas figuras trazadas hace más de 1,500 años por la cultura Nazca: el colibrí, el mono, la araña y muchas más. Esta experiencia única te conectará con el legado ancestral del Perú y dejará grabada en tu memoria una aventura inolvidable."
        },
        {
          image: "/images/nazca - ica/856e2c0e-2a1c-4d75-a743-65bc198bc759.jpg",
          title: "Cultura e historia en el desierto",
          description: "Más allá del sobrevuelo, Nazca e Ica ofrecen una riqueza cultural extraordinaria. Visitarás museos que resguardan la historia precolombina, conocerás el proceso artesanal del pisco y el vino, y explorarás paisajes desérticos que han sido testigos de civilizaciones milenarias. Un viaje que combina aventura, cultura y gastronomía."
        }
      ]
    }
  },
  'jauja-canon-shujto': {
    id: 3,
    slug: 'jauja-canon-shujto',
    title: "Jauja – Cañón de Shujto",
    subtitle: "Experiencia privada sugerida",
    duration: "2 días / 1 noche",
    description: "Historia viva, paisajes sagrados y naturaleza que inspira",
    price: "350",
    location: "Jauja - Cañón de Shujto",
    groupSize: "Grupos privados",
    guide: "Guía especializado incluido",
    images: [
      "/images/jauja - cañon de shutjo/28cc0aa2-04fa-469f-84ec-8016dd6fd97d.jpg",
      "/images/jauja - cañon de shutjo/72a29196-d4f0-42d9-9c10-26bbc3c74c4f.jpg",
      "/images/jauja - cañon de shutjo/73b4a46e-dd1c-4f7b-987d-303fb030359d.jpg",
      "/images/jauja - cañon de shutjo/8d9b9403-87d3-482f-8085-7457e97c9c1c.jpg",
      "/images/jauja - cañon de shutjo/9ebfe329-2ab3-44f9-8ffc-f8f0eca38cb3.jpg",
      "/images/jauja - cañon de shutjo/c2a3559d-a2dc-4019-8b84-d826cec01255.jpg",
      "/images/jauja - cañon de shutjo/28cc0aa2-04fa-469f-84ec-8016dd6fd97d.jpg",
      "/images/jauja - cañon de shutjo/72a29196-d4f0-42d9-9c10-26bbc3c74c4f.jpg"
    ],
    itinerary: [
      {
        day: 0,
        title: "LIMA – JAUJA",
        description: "SALIDA ANTICIPADA PARA UNA EXPERIENCIA SIN PRISAS\n\nEn Kusiaventuras, entendemos que un viaje bien vivido comienza con calma.\n\nPor ello, la salida se realiza la noche anterior 11:00 pm en movilidad turística privada, permitiendo llegar descansados y listos para disfrutar plenamente de la experiencia.\n\nRecojo desde hotel o aeropuerto y viaje nocturno acompañado por nuestro equipo, cuidando cada detalle del traslado."
      },
      {
        day: 1,
        title: "JAUJA TRADICIONAL & LAGUNA DE PACA",
        description: "Llegada a Jauja, primera capital del Perú, famosa por su clima privilegiado y su riqueza cultural. Tras el desayuno, iniciamos un recorrido diseñado para conectar con la esencia del Valle del Mantaro.\n\nCITY TOUR JAUJA\n• Plaza de Armas y entorno histórico\n• Iglesia Matriz\n• Casa de la Cultura\n• Mercado tradicional (contacto con la vida local)\n\nLAGUNA DE PACA\nNos dirigimos a la Laguna de Paca, uno de los paisajes más representativos de la región. Tiempo para paseo en bote (opcional), caminata tranquila y fotografía paisajística. Almuerzo en restaurante campestre frente a la laguna, cuidadosamente seleccionado por Kusiaventuras.\n\nCASCADAS DE QUERO (opcional según ritmo del grupo)\nPara quienes desean un toque adicional de naturaleza, se puede incluir la visita a las Cascadas de Quero, ideales para caminatas suaves y contacto directo con el entorno natural. Por la tarde, traslado al hotel previamente seleccionado en Jauja o alrededores, descanso y cena libre."
      },
      {
        day: 2,
        title: "CAÑÓN DE SHUJTO – EXPERIENCIA NATURAL DE ALTO IMPACTO",
        description: "Después del desayuno, partimos hacia uno de los escenarios naturales más impresionantes del centro del Perú: el Cañón de Shujto.\n\nCAÑÓN DE SHUJTO\nEste destino sorprende por sus formaciones rocosas, profundidad y energía natural. Durante la visita se realiza caminata interpretativa guiada, visita a miradores naturales y espacios para contemplación y fotografía. Es una experiencia que combina aventura ligera, silencio y conexión profunda con la naturaleza, muy valorada por viajeros exigentes.\n\nALMUERZO RURAL Y RETORNO\nAlmuerzo en restaurante local o experiencia gastronómica rural (según disponibilidad). Posteriormente, retorno a Lima en movilidad privada, con llegada aproximada por la noche (10:00 pm Aprox.)"
      }
    ],
    includedServices: [
      "Movilidad turística privada (todo el recorrido)",
      "Recojo desde hotel o aeropuerto",
      "Guía turístico profesional",
      "Asistencia permanente",
      "Gestión de hospedaje según requerimiento",
      "Coordinación de alimentos",
      "Itinerario flexible y personalizado"
    ],
    fullDayOption: {
      available: true,
      description: "Sí. Jauja y el Cañón de Shujto pueden realizarse en modalidad Full Day privado, ideal para viajeros con tiempo limitado. Sin embargo, Kusiaventuras recomienda 2 días / 1 noche para disfrutar el destino sin prisas y con mayor comodidad."
    },
    philosophy: "Este itinerario es una propuesta sugerida. En Kusiaventuras, cada detalle se adapta a tu ritmo, intereses y expectativas, porque entendemos que el verdadero lujo es viajar bien acompañado y sin apuros.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/jauja - cañon de shutjo/73b4a46e-dd1c-4f7b-987d-303fb030359d.jpg",
          title: "Cañón de Shujto: Belleza natural imponente",
          description: "El Cañón de Shujto es uno de los secretos mejor guardados de la sierra central peruana. Con paredes rocosas de más de 300 metros de altura, este impresionante cañón ofrece paisajes espectaculares, cascadas cristalinas y una conexión profunda con la naturaleza. Ideal para quienes buscan aventura, fotografía y tranquilidad lejos del turismo masivo."
        },
        {
          image: "/images/jauja - cañon de shutjo/9ebfe329-2ab3-44f9-8ffc-f8f0eca38cb3.jpg",
          title: "Laguna de Paca y cascadas de Quero",
          description: "La Laguna de Paca es un lugar lleno de historia y leyendas locales, rodeada de paisajes andinos que invitan a la reflexión y el descanso. Las cascadas de Quero, por su parte, ofrecen un espectáculo natural de agua y vegetación que complementa perfectamente esta experiencia en el corazón de Junín."
        }
      ]
    }
  },
  'oxapampa-pozuzo': {
    id: 4,
    slug: 'oxapampa-pozuzo',
    title: "Oxapampa – Pozuzo",
    subtitle: "Experiencia privada sugerida",
    duration: "3 días / 2 noches",
    description: "Selva central, herencia europea y café de clase mundial",
    price: "450",
    location: "Oxapampa - Pozuzo - Villa Rica",
    groupSize: "Grupos privados",
    guide: "Guía nativo especializado",
    images: [
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg",
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg",
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg",
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg",
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg",
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg",
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg",
      "https://cdn.getyourguide.com/img/tour/515946cea1886e9fd8d908dc771b8e5f24ce72166219d18686c5e8644476baefc.jpg/68.jpg"
    ],
    itinerary: [
      {
        day: 0,
        title: "LIMA – OXAPAMPA",
        description: "SALIDA ANTICIPADA PARA VIAJAR SIN ESTRÉS\n\nEn Kusiaventuras, creemos que un viaje memorable comienza con tranquilidad.\n\nPor ello, la salida se realiza la noche anterior 11:00 pm, en movilidad turística privada, con paradas estratégicas según el ritmo del cliente.\n\nDurante el trayecto, nuestro equipo brinda asistencia constante, cuidando el confort y la seguridad en todo momento."
      },
      {
        day: 1,
        title: "OXAPAMPA – NATURALEZA, CULTURA Y TRADICIÓN",
        description: "Llegada a Oxapampa, ciudad rodeada de bosques y montañas, con una identidad cultural única.\n\nCITY TOUR OXAPAMPA\nAcompañados por un guía nativo, iniciamos el recorrido por la Plaza Principal y arquitectura austro-alemana, Iglesia Santa Rosa y Mercado local con productos orgánicos y artesanales.\n\nBOSQUE DE PROTECCIÓN SAN MATÍAS–SAN CARLOS\nCaminata interpretativa por senderos naturales, donde el guía local explica la biodiversidad y la importancia de la conservación.\n\nCATARATA RÍO TIGRE\nVisita a una catarata accesible, ideal para conectar con la naturaleza, realizar fotografía y disfrutar del entorno. Almuerzo en restaurante local con gastronomía típica de la zona. Por la tarde, traslado al hospedaje previamente seleccionado, descanso y cena libre."
      },
      {
        day: 2,
        title: "POZUZO – HERENCIA EUROPEA VIVA",
        description: "Después del desayuno, partimos hacia Pozuzo, colonia austro-alemana fundada en el siglo XIX, donde el tiempo parece haberse detenido.\n\nPOZUZO HISTÓRICO\nRecorrido por Plaza Principal, Iglesia San José y Museo Schafferer (historia de los colonos).\n\nEXPERIENCIA RURAL EN POZUZO\nVisita a una granja o fundo local, donde el viajero conoce la producción artesanal, vida cotidiana de las familias pozucinas y degustación de productos típicos (quesos, embutidos, bebidas artesanales). Almuerzo tradicional pozucino. Por la tarde, retorno a Oxapampa o traslado a Villa Rica según la logística del viaje. Descanso en hotel."
      },
      {
        day: 3,
        title: "VILLA RICA – CAFÉ, IDENTIDAD Y DESPEDIDA",
        description: "Después del desayuno, nos dirigimos a Villa Rica, reconocida como la capital del café de calidad del Perú.\n\nRUTA DEL CAFÉ\nAcompañados por un productor local, viviremos una experiencia completa: visita a cafetales, proceso del grano a la taza y degustación guiada de café especial. Esta experiencia conecta al viajero con la tierra, el trabajo artesanal y la identidad local.\n\nMIRADORES NATURALES\nBreve caminata a miradores cercanos para apreciar el paisaje de la selva central y despedirse del destino. Almuerzo y retorno a Lima en movilidad privada."
      }
    ],
    includedServices: [
      "Movilidad turística privada durante todo el recorrido",
      "Recojo desde hotel o aeropuerto",
      "Guía turístico nativo en cada destino",
      "Asistencia permanente Kusiaventuras",
      "Gestión de hospedaje según requerimiento",
      "Coordinación de alimentos",
      "Paradas flexibles según preferencia del cliente"
    ],
    fullDayOption: {
      available: true,
      description: "Si el cliente dispone de menos tiempo, el viaje puede adaptarse a 2 días / 1 noche de la siguiente manera: Día 1: Lima – Oxapampa – City tour + catarata | Día 2: Pozuzo o Villa Rica – retorno a Lima. Kusiaventuras recomienda esta versión solo para viajeros con buen ritmo."
    },
    philosophy: "Cada experiencia es diseñada a medida, porque entendemos que el verdadero lujo es vivir el destino con calma, conocimiento y acompañamiento profesional.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/tours/4oxapampa.jpg",
          title: "Oxapampa: Reserva de Biosfera",
          description: "Oxapampa es una joya de la selva central, declarada Reserva de Biosfera por la UNESCO. Su arquitectura austro-alemana, su clima agradable y sus paisajes naturales la convierten en un destino único. Aquí podrás explorar cataratas, bosques de neblina y disfrutar de la hospitalidad de sus habitantes, descendientes de colonos europeos que llegaron hace más de un siglo."
        },
        {
          image: "/images/tours/4oxapampa.jpg",
          title: "Pozuzo: Pueblo austro-alemán en el Perú",
          description: "Pozuzo es un pueblo único en Sudamérica, fundado por colonos austriacos y alemanes en el siglo XIX. Sus casas de madera, su gastronomía europea con toques peruanos y su cultura preservada te transportarán a otra época y lugar. Es un destino perfecto para quienes buscan historia, cultura y paisajes de selva alta inolvidables."
        }
      ]
    }
  },
  'cajamarca': {
    id: 5,
    slug: 'cajamarca',
    title: "Cajamarca",
    subtitle: "Experiencia privada sugerida",
    duration: "3 días / 2 noches",
    description: "Historia que marcó al Perú, tradición viva y descanso en los Andes",
    price: "480",
    location: "Cajamarca",
    groupSize: "Grupos privados",
    guide: "Guía local especializado",
    images: [
      "/images/cajamarca/bosque de piedras.jpg",
      "/images/cajamarca/boque cajamarca.jpg",
      "/images/cajamarca/textil cajamarca.jpg",
      "/images/cajamarca/bosque de piedras.jpg",
      "/images/cajamarca/boque cajamarca.jpg",
      "/images/cajamarca/textil cajamarca.jpg",
      "/images/cajamarca/bosque de piedras.jpg",
      "/images/cajamarca/boque cajamarca.jpg"
    ],
    itinerary: [
      {
        day: 0,
        title: "OPCIONES DE INICIO DEL VIAJE",
        description: "Kusiaventuras se adapta a tu forma de viajar:\n\nOPCIÓN A – DESDE LIMA EN MOVILIDAD PRIVADA\nSalida anticipada (día anterior por la noche 9:00 pm), en transporte turístico privado, con paradas técnicas planificadas, asistencia constante y viaje acompañado.\n\nOPCIÓN B – RECOJO EN AEROPUERTO DE CAJAMARCA\nRecepción personalizada en el aeropuerto y traslado directo al hotel seleccionado (vuelo no incluido). Ambas opciones garantizan comodidad, seguridad y cero estrés."
      },
      {
        day: 1,
        title: "CAJAMARCA HISTÓRICA – ENCUENTRO CON EL PASADO",
        description: "Llegada a Cajamarca, traslado al hotel y tiempo para descanso ligero y desayuno.\n\nCITY TOUR HISTÓRICO DE CAJAMARCA\nIniciamos un recorrido pausado, acompañado por guía local especializado, visitando Plaza de Armas, Cuarto del Rescate (escenario clave de la historia del Perú), Conjunto monumental de Belén (iglesia, museo y hospital colonial) y Catedral de Cajamarca. Este primer día está diseñado para comprender el destino, no solo visitarlo.\n\nALMUERZO TRADICIONAL\nRestaurante local seleccionado, con gastronomía típica cajamarquina. Por la tarde, tiempo libre para caminar, disfrutar un café local o descansar. Cena libre y descanso."
      },
      {
        day: 2,
        title: "CUMBEMAYO – NATURALEZA, ENERGÍA Y CONTEMPLACIÓN",
        description: "Después del desayuno, partimos hacia uno de los lugares más enigmáticos del Perú:\n\nCUMBEMAYO\nUbicado a más de 3,500 m.s.n.m., este complejo arqueológico sorprende por el canal preincaico tallado en piedra, formaciones rocosas conocidas como los frailones y paisajes ideales para caminatas suaves y fotografía. Aquí el viajero vive silencio, amplitud y conexión, valores muy apreciados por el público de Kusiaventuras.\n\nEXPERIENCIA RURAL (OPCIONAL)\nVisita a una hacienda o centro artesanal, donde se puede conocer la producción de lácteos, tradiciones campesinas y degustación de productos locales. Almuerzo campestre o en la ciudad. Por la tarde, retorno al hotel y tiempo libre."
      },
      {
        day: 3,
        title: "BAÑOS DEL INCA – DESPEDIDA CON BIENESTAR",
        description: "Después del desayuno, nos dirigimos a los tradicionales Baños del Inca.\n\nBAÑOS DEL INCA\nFamosos por sus aguas termales de origen volcánico, utilizadas desde la época incaica. Tiempo para relajación en pozas privadas o públicas y descanso para el bienestar físico. Este cierre del viaje genera una sensación emocional positiva, ideal para terminar la experiencia.\n\nALMUERZO Y RETORNO\nAlmuerzo final y traslado con retorno a Lima en movilidad privada o traslado al aeropuerto de Cajamarca. Fin de los servicios."
      }
    ],
    includedServices: [
      "Movilidad turística privada (según modalidad)",
      "Recojo desde hotel o aeropuerto",
      "Guía turístico profesional local",
      "Asistencia permanente Kusiaventuras",
      "Gestión de hospedaje según requerimiento",
      "Coordinación de alimentos y tiempos de descanso",
      "Itinerario flexible y personalizado"
    ],
    fullDayOption: {
      available: false,
      description: "Este tour requiere 3 días / 2 noches para disfrutar completamente de la experiencia histórica, natural y de bienestar que ofrece Cajamarca."
    },
    philosophy: "Este programa es una experiencia sugerida. Cada viaje puede adaptarse a intereses específicos: más cultura, más descanso o experiencias rurales. Porque en Kusiaventuras, el lujo no es ostentación, es viajar bien acompañado, informado y tranquilo.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/cajamarca/boque cajamarca.jpg",
          title: "Cajamarca: Historia y arquitectura colonial",
          description: "Cajamarca es la ciudad donde se escribió uno de los capítulos más importantes de la historia peruana: el encuentro entre Atahualpa y los conquistadores españoles. Sus calles empedradas, iglesias coloniales y plazas históricas te transportarán al pasado, mientras disfrutas de la calidez de su gente y la riqueza de su cultura viva."
        },
        {
          image: "/images/cajamarca/bosque de piedras.jpg",
          title: "Bosque de Piedras y paisajes naturales",
          description: "El Bosque de Piedras de Cajamarca es una formación geológica única, donde las rocas han sido esculpidas por el viento y la lluvia durante miles de años, creando figuras caprichosas que despiertan la imaginación. Este destino combina naturaleza, geología y misticismo, siendo perfecto para los amantes del senderismo y la fotografía."
        }
      ]
    }
  },
  'lunahuana-cerro-azul': {
    id: 6,
    slug: 'lunahuana-cerro-azul',
    title: "Lunahuaná & Cerro Azul",
    subtitle: "Experiencia privada sugerida",
    duration: "2 días / 1 noche",
    description: "Aventura suave, tradición vitivinícola y mar en calma",
    price: "320",
    location: "Lunahuaná - Cerro Azul",
    groupSize: "Grupos privados",
    guide: "Guía especializado incluido",
    images: [
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg",
      "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/8d/61/8a.jpg"
    ],
    itinerary: [
      {
        day: 1,
        title: "LIMA – LUNAHUANÁ",
        description: "VIAJE CÓMODO, EXPERIENCIA SIN PRISAS\nSalida temprano (5:00 am) desde Lima en movilidad turística privada, con recojo desde hotel o domicilio. Durante el trayecto se realizan paradas técnicas programadas para comodidad del pasajero.\n\nLlegada a Lunahuaná, valle conocido por su clima cálido, viñedos y actividades recreativas.\n\nRÍO CAÑETE – AVENTURA SEGURA\nPara quienes buscan emoción controlada, se ofrece canotaje en el río Cañete, realizado con operadores formales, equipos certificados y guías especializados. (Actividad opcional, adaptada al perfil del grupo).\n\nRUTA DE LOS VIÑEDOS\nVisita a viñedos tradicionales de la zona:\n• Viña Los Reyes\n• Viña Santa María u otros fundos locales\nAquí se conoce el proceso artesanal del vino y pisco, con degustación guiada.\n\nALMUERZO CAMPESTRE\nRestaurante seleccionado por Kusiaventuras, con gastronomía local y entorno tranquilo.\n\nPUENTE COLGANTE DE CATAPALLA\nCaminata suave y tiempo para fotografía en uno de los puntos más representativos del valle. Por la tarde, traslado al hotel o lodge previamente gestionado. Cena libre y descanso."
      },
      {
        day: 2,
        title: "CERRO AZUL – MAR, HISTORIA Y DESPEDIDA",
        description: "Después del desayuno, salida rumbo a Cerro Azul, balneario tradicional de la provincia de Cañete.\n\nCERRO AZUL TRADICIONAL\nRecorrido guiado por:\n• Muelle de Cerro Azul\n• Playa principal\n• Zona histórica y miradores naturales\nTiempo libre para caminar junto al mar, relajarse y disfrutar del ambiente costero.\n\nALMUERZO FRENTE AL MAR\nRestaurante local con vista al océano, priorizando comodidad y buena atención. Por la tarde, retorno a Lima en movilidad privada."
      }
    ],
    includedServices: [
      "Movilidad turística privada ida y retorno",
      "Recojo desde hotel o domicilio",
      "Guía turístico profesional",
      "Asistencia permanente Kusiaventuras",
      "Gestión de hospedaje según preferencia",
      "Coordinación de actividades y alimentos",
      "Operadores formales y seguros"
    ],
    fullDayOption: {
      available: true,
      description: "Para clientes con tiempo limitado, el programa puede adaptarse a Full Day privado: Lima – Lunahuaná – Viñedos – Puente Catapalla – Cerro Azul – Lima. Esta modalidad prioriza experiencias clave, ritmo dinámico y retorno el mismo día."
    },
    philosophy: "Cada viaje es una propuesta flexible, pensada para adaptarse al estilo del viajero. Porque en Kusiaventuras, el verdadero lujo es sentirse cuidado en cada etapa del camino.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/tours/6lunahuana.jpg",
          title: "Lunahuaná: Aventura y naturaleza",
          description: "Lunahuaná es el destino perfecto para quienes buscan aventura cerca de Lima. Sus ríos ofrecen canotaje y rafting de diferentes niveles, mientras que sus viñedos artesanales producen piscos y vinos de calidad reconocida. Un lugar donde la adrenalina y el buen gusto se encuentran en perfecta armonía."
        },
        {
          image: "/images/tours/6lunahuana.jpg",
          title: "Cerro Azul: Playa y descanso",
          description: "Cerro Azul es un tradicional balneario de la costa sur, conocido por sus playas tranquilas, su rica gastronomía marina y su ambiente relajado. Es el complemento ideal después de la aventura en Lunahuaná, ofreciendo descanso, sol y los mejores ceviches de la región."
        }
      ]
    }
  },
  'huancaya-vilca-laraos': {
    id: 7,
    slug: 'huancaya-vilca-laraos',
    title: "Huancaya – Vilca – Laraos",
    subtitle: "Experiencia Kusiaventuras",
    duration: "3 días / 2 noches",
    description: "Un reencuentro con el Perú profundo, paisajes que sanan el alma y caminos que cuentan historia",
    price: "380",
    location: "Laraos - Huancaya - Vilca",
    groupSize: "Grupos privados",
    guide: "Guía local experto",
    images: [
      "/images/huancaya - vilca - laraos/laguna aul - huancaya.jpg",
      "/images/huancaya - vilca - laraos/paseo en bote - huancaya.jpg",
      "/images/huancaya - vilca - laraos/domos huancaya.jpg",
      "/images/huancaya - vilca - laraos/mirador carhuayno - huancaya.jpg",
      "/images/huancaya - vilca - laraos/puente bicentenario de vilca.jpg",
      "/images/huancaya - vilca - laraos/bosque del amor- vilca.jpg",
      "/images/huancaya - vilca - laraos/tour privado familiar.jpg",
      "/images/huancaya - vilca - laraos/noche de fogata - glamping huancaya.jpg"
    ],
    itinerary: [
      {
        day: 1,
        title: "LIMA → LARAOS – EL INICIO CONSCIENTE DEL VIAJE",
        description: " SALIDA SUGERIDA: 9:00 P.M. (UN DÍA ANTES)\n\nViaje nocturno en movilidad privada, asientos reclinables, paradas técnicas programadas y conducción profesional.\n\nDormir en ruta permite llegar descansados y aclimatados.\n\n MAÑANA – LARAOS\n\n Llegada a Laraos – Desayuno local\nNada apura. El cuerpo se adapta, la mente se relaja.\n\n CAMINO VIRREINAL\nUn sendero histórico que conecta pasado y presente. Aquí no se camina: se siente.\nEl guía local comparte historias que no están en Google.\n\n LAGUNA DE COCHAPAMPA\nSilencio, reflejos, aire puro.\nTiempo libre para fotos, contemplación y conexión.\n\n ALMUERZO TÍPICO EN LARAOS\nProductos locales, sazón andina, experiencia auténtica.\n\n PUENTE TINCO – EL MÁS ALTO DE LATINOAMÉRICA\nUna experiencia emocionante, segura y controlada.\nAquí el viajero siente adrenalina + confianza.\n\n TRASLADO TRANQUILO HACIA HUANCAYA\nRuta escénica, paradas fotográficas sin apuros.\n\n Llegada a Huancaya – Check-in\nAlojamiento seleccionado por confort y ubicación.\n\n Cena y descanso profundo "
      },
      {
        day: 2,
        title: "HUANCAYA – EL CORAZÓN DE NOR YAUYOS",
        description: " DESAYUNO ANDINO\nEnergía natural para un día inolvidable.\n\n CASCADAS DE HUANCAYA\n• Cabracancha\n• Puente estilo colonial\n• Mirador de Carhuayno\n\nCaminatas suaves, sin exigencias físicas.\n\n PASEO EN BOTE EN LA LAGUNA DE HUALLHUA\nRecorrido por las cascadas de Rosas y laguna azul.\nParadas según el ritmo del grupo.\nAquí manda el viajero, no el reloj.\n\n ALMUERZO TÍPICO HUANCAYANO\nTiempo real para disfrutar, no para correr.\n\n PUENTES COLONIALES Y PASEO POR EL PUEBLO\nContacto con la gente local, fotos auténticas.\n\n Cena libre o recomendada por el guía, fogata (opcional).\nNoche tranquila, aire puro, silencio reparador."
      },
      {
        day: 3,
        title: "VILCA → RETORNO – DESPEDIDA QUE SE QUEDA EN EL CORAZÓN",
        description: " Desayuno y salida a Vilca\n\n LAGUNA PAPACOCHA, MIRADOR CANTA GALLO, CASCADAS DE HIERBA BUENA\nUn espejo natural rodeado de montañas.\nIdeal para cerrar el viaje con calma.\n\n PLAZA DE VILCA Y PUENTE BICENTENARIO\nHistoria viva, tradiciones intactas.\n\n ALMUERZO FINAL\nConversaciones, risas y recuerdos.\n\n RETORNO A LIMA EN MOVILIDAD PRIVADA\nParadas técnicas planificadas.\n\n Llegada aproximada a Lima."
      }
    ],
    includedServices: [
      "Movilidad privada",
      "Guías locales expertos",
      "Ritmo humano, sin apuros",
      "Seguridad, confort y organización real",
      "Experiencias auténticas, no masivas",
      "Gestión de hospedaje",
      "Coordinación de alimentos"
    ],
    fullDayOption: {
      available: true,
      description: "Opción adaptable 2 DÍAS / 1 NOCHE - Huancaya & Vilca: Salida nocturna directa a Huancaya, Día completo en Huancaya, Día 2: Vilca + retorno. Ideal para quienes disponen de menos tiempo, sin perder calidad."
    },
    philosophy: "Este viaje no se vende por precio, se elige por calidad. Movilidad 100% privada, paradas a su ritmo, guía local, gastronomía típica y noches de descanso real. Este no es un tour. Es un reencuentro con el Perú profundo.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/huancaya - vilca - laraos/laguna aul - huancaya.jpg",
          title: "Lagunas turquesas de Huancaya",
          description: "Las lagunas de Huancaya son de un color turquesa intenso, producto de los minerales naturales del suelo andino. Rodeadas de montañas y vegetación, ofrecen un espectáculo visual único. Aquí podrás realizar paseos en bote, caminatas contemplativas y conectar profundamente con la naturaleza en su estado más puro."
        },
        {
          image: "/images/huancaya - vilca - laraos/paseo en bote - huancaya.jpg",
          title: "Cascadas de Cabracancha y puentes coloniales",
          description: "Las cascadas de Cabracancha son un espectáculo natural impresionante, con caídas de agua que forman piscinas naturales cristalinas. Los puentes coloniales de piedra que atraviesan los ríos añaden un toque histórico y fotogénico a este paisaje andino, creando una experiencia visual y cultural inolvidable."
        },
        {
          image: "/images/huancaya - vilca - laraos/domos huancaya.jpg",
          title: "Experiencia de descanso en domos",
          description: "Para quienes buscan una experiencia única, Huancaya ofrece alojamiento en domos con vistas panorámicas a las lagunas y montañas. Es la combinación perfecta entre comodidad, naturaleza y una conexión íntima con el entorno, permitiendo disfrutar de noches estrelladas y amaneceres mágicos."
        }
      ]
    }
  },
  'tarma-la-merced': {
    id: 8,
    slug: 'tarma-la-merced',
    title: "Tarma – La Merced",
    subtitle: "Experiencia sugerida desde Lima",
    duration: "2 días / 1 noche",
    description: "Movilidad privada | Servicio personalizado | Ritmo sin apuros",
    price: "340",
    location: "Tarma - La Merced",
    groupSize: "Grupos privados",
    guide: "Guía especializado incluido",
    images: [
      "/images/tarma - la merced/0e5d56b9-c56e-4c39-b632-a9f9ddb6f435.jpg",
      "/images/tarma - la merced/446ee84d-c337-4001-88c2-727b6005f392.jpg",
      "/images/tarma - la merced/5fdc9a82-a4b6-4a7f-92e5-96069aae69ee.jpg",
      "/images/tarma - la merced/907b441f-bed1-4e50-b624-b2a9e3209bcc.jpg",
      "/images/tarma - la merced/0e5d56b9-c56e-4c39-b632-a9f9ddb6f435.jpg",
      "/images/tarma - la merced/446ee84d-c337-4001-88c2-727b6005f392.jpg",
      "/images/tarma - la merced/5fdc9a82-a4b6-4a7f-92e5-96069aae69ee.jpg",
      "/images/tarma - la merced/907b441f-bed1-4e50-b624-b2a9e3209bcc.jpg"
    ],
    itinerary: [
      {
        day: 0,
        title: "SALIDA PREVIA (LIMA → TARMA)",
        description: "HORARIO SUGERIDO:\nRecojo personalizado desde hotel o aeropuerto en Lima (noche previa: 9:00 – 10:00 p.m.)\n\nEXPERIENCIA:\nViaje nocturno en movilidad turística privada, asientos reclinables, paradas técnicas programadas y conducción profesional. Este formato permite aprovechar el día completo en destino sin desgaste físico.\n\nMientras descansas, nosotros nos encargamos del camino."
      },
      {
        day: 1,
        title: "TARMA, LA CIUDAD DE LAS FLORES ",
        description: "06:30 – 07:00 A.M. | LLEGADA A TARMA\nTiempo para higiene personal y desayuno recomendado (no incluido).\n\n CITY TOUR TARMA (MAÑANA)\n• Plaza de Armas de Tarma – arquitectura, historia y entorno floral\n• Catedral Santa Ana – ícono religioso y cultural\n• Valle las flores\n• Mirador camino inca\n• Pampas de Junín (avistamiento de vicuñas)\n• Mirador natural – vista panorámica del valle de San Pedro de Cajas\n• Cachi Pozo (San Pedro de Cajas)\n• Mercado local – contacto auténtico con productos artesanales y costumbres\n\n NATURALEZA Y MISTICISMO\n• Gruta de Guagapo (opcional, según perfil del cliente)\n• Rostro de Cristo\n\nUna de las cavernas más profundas del Perú, rodeada de misticismo y misterio.\n\n13:00 P.M. | ALMUERZO RECOMENDADO\nRestaurante turístico con gastronomía típica (trucha, pachamanca, platos regionales).\n\n TARDE RELAJADA\nSantuario del Señor de Muruhuay\nEspacio de fe, calma y contemplación, muy valorado por viajeros adultos y familias.\n\n17:30 – 18:00 P.M. | CHECK-IN HOTEL\nHotel previamente reservado según presupuesto y expectativas del cliente (Kusiaventuras asesora y garantiza la elección).\n\nNOCHE LIBRE\nCena tranquila, paseo nocturno o descanso total."
      },
      {
        day: 2,
        title: "LA MERCED, CORAZÓN DE LA SELVA CENTRAL ",
        description: "07:30 A.M. | Desayuno en hotel\n\n08:30 A.M. | Salida hacia La Merced (1 h aprox.)\n\n RUTA ESCÉNICA\nDurante el trayecto, el paisaje cambia progresivamente de sierra a selva, uno de los momentos más valorados por los viajeros.\n• Mirador de Carpapata\n• Catarata Cabello de Ángel\n• Ducha del Diablo\n• Paso de los Valientes\n\n TOUR LA MERCED\n• Catarata Bayoz y Velo de Novia (fácil acceso)\n• Comunidad Nativa Asháninka\n• Paseo en bote (opcional)\n• Experiencia vivencial del café: proceso, degustación y compra directa\n\n13:30 P.M. | ALMUERZO TÍPICO\nJuane, tacacho, cecina u opciones regionales.\n\n TIEMPO LIBRE Y RETORNO\n• Paseo por el centro de La Merced\n• Compra de productos locales\n\n15:30 – 16:00 P.M. | RETORNO A LIMA\nLlegada aproximada a Lima entre 10:00 – 11:00 p.m., con paradas programadas."
      }
    ],
    includedServices: [
      "Movilidad turística privada",
      "Recojo desde hotel o aeropuerto",
      "Guía turístico profesional",
      "Asistencia permanente Kusiaventuras",
      "Gestión de hospedaje según requerimiento",
      "Coordinación de alimentos",
      "Paradas programadas según ritmo del cliente"
    ],
    fullDayOption: {
      available: false,
      description: "Este viaje está diseñado para viajeros exigentes que desean desconectarse de la ciudad, disfrutar de paisajes naturales, cultura viva y clima privilegiado, todo con la tranquilidad de estar acompañados por una agencia que cuida cada detalle."
    },
    philosophy: "Este viaje está diseñado para viajeros exigentes que desean desconectarse de la ciudad, disfrutar de paisajes naturales, cultura viva y clima privilegiado, todo con la tranquilidad de estar acompañados por una agencia que cuida cada detalle antes, durante y después del viaje.",
    additionalInfo: {
      blocks: [
        {
          image: "/images/tarma - la merced/0e5d56b9-c56e-4c39-b632-a9f9ddb6f435.jpg",
          title: "Tarma: La Perla de los Andes",
          description: "Tarma es conocida como la 'Perla de los Andes' por su clima primaveral durante todo el año y sus hermosos paisajes florales. Sus campos de flores, especialmente durante las fiestas de Semana Santa, crean alfombras naturales de colores que maravillan a propios y extraños. Un destino que combina naturaleza, tradición y tranquilidad."
        },
        {
          image: "/images/tarma - la merced/5fdc9a82-a4b6-4a7f-92e5-96069aae69ee.jpg",
          title: "La Merced: Puerta a la selva central",
          description: "La Merced es la puerta de entrada a la exuberante selva central peruana. Aquí podrás experimentar el cambio de clima y vegetación, visitar plantaciones de café y cacao, y conocer comunidades locales que mantienen vivas sus tradiciones. Es el punto de encuentro entre la sierra y la selva, ofreciendo una riqueza natural y cultural única."
        }
      ]
    }
  }
};

const TourDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showStickyFooter, setShowStickyFooter] = useState(false);
  const [stickyFooterClosed, setStickyFooterClosed] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const tour = tourData[slug || ''];

  // Scroll al inicio cuando cambie el tour
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800 && !stickyFooterClosed) {
        setShowStickyFooter(true);
      } else if (window.scrollY <= 800) {
        setShowStickyFooter(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [stickyFooterClosed]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (tour?.images) {
        setCurrentImageIndex((prev) => (prev + 1) % tour.images.length);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [tour]);

  if (!tour) {
    return <div>Tour no encontrado</div>;
  }

  const handleCloseStickyFooter = () => {
    setStickyFooterClosed(true);
    setShowStickyFooter(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section con Info */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Columna Izquierda - Título y Descripción */}
            <div className="lg:col-span-2">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-wide">
                {tour.title}
              </h1>
              <p className="text-xl text-amber-500 mb-2 font-semibold">{tour.subtitle}</p>
              <p className="text-lg text-gray-300 mb-6">{tour.description}</p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar className="text-amber-500" size={20} />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin className="text-amber-500" size={20} />
                  <span>{tour.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Users className="text-amber-500" size={20} />
                  <span>{tour.groupSize}</span>
                </div>
              </div>
            </div>

            {/* Columna Derecha - Card de Info y Precio */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 shadow-xl sticky top-32">
                <div className="text-center mb-6">
                  <p className="text-gray-600 text-sm uppercase tracking-wider mb-2">Desde</p>
                  <p className="text-5xl font-bold text-gray-900">S/ {tour.price}</p>
                  <p className="text-gray-500 text-sm mt-1">por persona</p>
                </div>
                
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-start gap-2">
                    <Clock className="text-amber-500 mt-0.5" size={18} />
                    <span className="text-gray-700">{tour.duration}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="text-amber-500 mt-0.5" size={18} />
                    <span className="text-gray-700">{tour.location}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Users className="text-amber-500 mt-0.5" size={18} />
                    <span className="text-gray-700">{tour.guide}</span>
                  </div>
                </div>

                <a
                  href={`${WHATSAPP_BASE}Hola, quiero información sobre el tour ${tour.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-black text-white font-bold text-sm uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all duration-300"
                >
                  <MessageCircle size={20} />
                  Pregunte Ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carrusel de Imágenes */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative overflow-hidden">
            <div
              ref={carouselRef}
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
            >
              {tour.images.map((image: string, index: number) => (
                <div key={index} className="w-full flex-shrink-0">
                  <img
                    src={image}
                    alt={`${tour.title} - Imagen ${index + 1}`}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
              ))}
            </div>
            
            {/* Indicadores */}
            <div className="flex justify-center gap-2 mt-6">
              {tour.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-2 transition-all duration-300 ${
                    currentImageIndex === index
                      ? 'bg-amber-500 w-8'
                      : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                  aria-label={`Ver imagen ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Itinerario - Diseño Premium Intercalado */}
      <section className="py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              Itinerario del Viaje
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
          </div>
          
          {/* Itinerary Days - Alternating Layout */}
          <div className="space-y-16">
            {tour.itinerary.map((day: TourItinerary, index: number) => {
              const isEven = index % 2 === 0;
              const imageIndex = index % tour.images.length;
              
              return (
                <div key={index} className="relative">
                  {/* Day Badge Floating */}
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-3 bg-black text-white px-6 py-3 shadow-lg">
                      <span className="text-2xl font-bold">DÍA {day.day}</span>
                      <div className="w-px h-6 bg-white/30"></div>
                      <span className="text-sm font-medium tracking-wide">{tour.duration}</span>
                    </div>
                  </div>

                  {/* Content Grid - 50/50 Balance */}
                  <div className={`grid md:grid-cols-2 gap-8 items-center ${isEven ? '' : 'md:grid-flow-dense'}`}>
                    
                    {/* Text Block */}
                    <div className={`${isEven ? 'md:col-start-1' : 'md:col-start-2'} space-y-4`}>
                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight mb-4">
                        {day.title}
                      </h3>
                      
                      {/* Description - Optimized */}
                      <div className="prose prose-sm max-w-none">
                        <div className="text-gray-700 leading-relaxed space-y-3 text-base whitespace-pre-line">
                          {day.description}
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="pt-4">
                        <a
                          href={`${WHATSAPP_BASE}Quiero más detalles del día ${day.day} del tour ${tour.title}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-700 transition-colors group"
                        >
                          <MessageCircle size={18} />
                          <span>Consultar este día</span>
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </a>
                      </div>
                    </div>
                    
                    {/* Image Block - Medium Size */}
                    <div className={`${isEven ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`}>
                      <div className="relative overflow-hidden rounded-lg shadow-xl group">
                        <img
                          src={tour.images[imageIndex]}
                          alt={`${day.title} - Día ${day.day}`}
                          className="w-full h-[350px] md:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Overlay sutil */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Elegant Separator */}
                  {index < tour.itinerary.length - 1 && (
                    <div className="mt-16 flex items-center justify-center">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-px bg-gradient-to-r from-transparent to-gray-300"></div>
                        <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                        <div className="w-16 h-px bg-gradient-to-l from-transparent to-gray-300"></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Footer */}
          <div className="mt-16 text-center bg-gradient-to-r from-black to-gray-800 p-8 rounded-lg shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Listo para vivir esta experiencia?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Todos nuestros itinerarios son flexibles y se adaptan completamente a tus preferencias, ritmo y presupuesto.
            </p>

            <div className="mt-8 text-center">
              <a
                href={`${WHATSAPP_BASE}Hola, quiero el itinerario completo del tour ${tour.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-10 py-4 bg-amber-500 text-black font-bold text-base tracking-wide hover:bg-amber-400 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <MessageCircle size={22} />
                Solicitar Itinerario Completo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Incluidos */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-br from-gray-900 to-black p-8 md:p-10 shadow-2xl rounded-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center md:text-left">
              Servicios Incluidos
            </h2>
            
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
              {tour.includedServices.map((service: string, index: number) => (
                <div key={index} className="flex items-start gap-3 text-white">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-200 text-base leading-relaxed">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Day Option */}
      {tour.fullDayOption.available && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white p-8 shadow-lg border-l-4 border-amber-500">
              <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-wide mb-4">
                ¿Puede hacerse en Full Day?
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {tour.fullDayOption.description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Filosofía Kusiaventuras */}
      <section className="py-12 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white uppercase tracking-wide mb-6">
              Filosofía Kusiaventuras
            </h2>
            <p className="text-gray-300 leading-relaxed text-xl max-w-4xl mx-auto">
              {tour.philosophy}
            </p>
          </div>
        </div>
      </section>

      {/* Información Adicional - Bloques Alternados */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 uppercase tracking-wide text-center">
            Explora el Destino
          </h2>
          
          <div className="space-y-16 md:space-y-20">
            {tour.additionalInfo.blocks.map((block, index) => (
              <div 
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-8 md:gap-12 items-center transition-all duration-500 hover:scale-[1.02]`}
              >
                {/* Imagen */}
                <div className="w-full md:w-1/2 overflow-hidden rounded-lg shadow-xl">
                  <img
                    src={block.image}
                    alt={block.title}
                    className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>

                {/* Texto */}
                <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                    {block.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                    {block.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tours Relacionados */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-full mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 uppercase tracking-wide text-center px-4">
            Tours Relacionados
          </h2>
          <PopularTours />
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default TourDetail;
