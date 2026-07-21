export const BUSINESS = {
  name: "Serviautos L.D",
  fullName: "Serviautos L.D Latonería y Pintura",
  category: "Latonería y pintura automotriz",
  address: "Cra. 55 #79a-40, Bogotá, Colombia",
  phone: "320 217 8273",
  phoneHref: "tel:+573202178273",
  whatsapp: "https://wa.me/573202178273",
  rating: "5.0",
  reviews: "300+",
  hours: "Lun – Vie · 8:00 – 18:00 · Sáb · 8:00 – 14:00",
}

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Galería", href: "#galeria" },
  { label: "Agenda", href: "#agenda" },
  { label: "Contacto", href: "#contacto" },
]

export const HERO_STATS = [
  { value: "5.0★", label: "Calificación" },
  { value: "300+", label: "Reseñas verificadas" },
  { value: "15+", label: "Años de oficio" },
]

export const SERVICES = [
  {
    id: "latoneria",
    icon: "Hammer",
    title: "Latonería",
    tag: "01",
    description:
      "Enderezamos cada panel con precisión milimétrica. Soldadura MIG, desabolladura sin pintura y alineación estructural sobre banca de medición.",
    points: ["Desabolladura PDR", "Soldadura MIG/TIG", "Banca de alineación"],
  },
  {
    id: "pintura",
    icon: "SprayCan",
    title: "Pintura Premium",
    tag: "02",
    description:
      "Cabina presurizada con igualación computarizada de color. Acabados espejo, mate o perlado con pinturas de línea OEM y garantía escrita.",
    points: ["Igualación computarizada", "Cabina presurizada", "Garantía escrita"],
  },
  {
    id: "restauracion",
    icon: "RefreshCcw",
    title: "Restauración",
    tag: "03",
    description:
      "Devolvemos vehículos completos a su estado original —o mejor. Proyectos clásicos, colección y alto rendimiento con documentación fotográfica.",
    points: ["Clásicos y colección", "Proceso documentado", "Entrega llave en mano"],
  },
  {
    id: "pulido",
    icon: "Sparkles",
    title: "Pulido",
    tag: "04",
    description:
      "Corrección de pintura en múltiples etapas. Eliminamos swirls, rayones y oxidación para revelar un brillo profundo de showroom.",
    points: ["Corrección multietapa", "Medición de espesores", "Acabado espejo"],
  },
  {
    id: "ceramica",
    icon: "Shield",
    title: "Cerámica",
    tag: "05",
    description:
      "Recubrimientos cerámicos 9H que protegen la pintura por años. Hidrofobicidad extremo, resistencia química y brillo permanente.",
    points: ["Coating 9H", "Hasta 5 años", "Mantenimiento incluido"],
  },
  {
    id: "detallado",
    icon: "Gem",
    title: "Detallado",
    tag: "06",
    description:
      "Detallado interior y exterior de nivel concurso. Motor, tapicería, cueros y cristales tratados con productos profesionales.",
    points: ["Interior profundo", "Tratamiento de cueros", "Motor detallado"],
  },
  {
    id: "peritaje",
    icon: "ClipboardCheck",
    title: "Peritaje Estético",
    tag: "07",
    description:
      "Evaluación técnica del estado de latonería y pintura de tu vehículo. Informe detallado con fotografías y presupuesto transparente.",
    points: ["Informe fotográfico", "Presupuesto claro", "Sin compromiso"],
  },
]

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Valoración",
    subtitle: "Diagnóstico honesto",
    description:
      "Recibimos tu vehículo, escuchamos lo que necesitas y evaluamos cada daño con luz de inspección y medidores de espesor. Sin sorpresas.",
    image: "/images/technician-lift.jpg",
  },
  {
    num: "02",
    title: "Presupuesto",
    subtitle: "Transparencia total",
    description:
      "Te entregamos un presupuesto detallado, partida por partida, con fotografías y tiempos de entrega reales. Tú apruebas cada paso.",
    image: "/images/bmw-m4-garage.jpg",
  },
  {
    num: "03",
    title: "Latonería",
    subtitle: "La forma perfecta",
    description:
      "Nuestros maestros devuelven la geometría original a cada panel: soldadura, enderezada y masillado con precisión de relojería.",
    image: "/images/bodywork-filler.jpg",
  },
  {
    num: "04",
    title: "Pintura",
    subtitle: "Color exacto",
    description:
      "Aplicación en cabina presurizada con color igualado por espectrofotómetro. Capas parejas, textura original, curado controlado.",
    image: "/images/booth-painter-bumper.jpg",
  },
  {
    num: "05",
    title: "Acabado",
    subtitle: "El detalle final",
    description:
      "Pulido de entrega, inspección bajo luz crítica y limpieza completa. Tu auto sale como salió del concesionario — o mejor.",
    image: "/images/ceramic-red.jpg",
  },
]

export type PortfolioItem = {
  src: string
  title: string
  category: string
  span: "tall" | "wide" | "normal"
  height: string
}

export const PORTFOLIO_CATEGORIES = ["Todos", "Pintura", "Restauración", "Detallado", "Latonería"]

export const PORTFOLIO: PortfolioItem[] = [
  { src: "/images/bmw-m4-garage.jpg", title: "BMW M4 — Pintura completa", category: "Pintura", span: "wide", height: "h-72 md:h-80" },
  { src: "/images/supra-red-night.jpg", title: "Toyota Supra MK4 — Restauración", category: "Restauración", span: "tall", height: "h-[26rem] md:h-[30rem]" },
  { src: "/images/gtr-night-rain.jpg", title: "Nissan GT-R — Corrección de color", category: "Pintura", span: "normal", height: "h-56 md:h-64" },
  { src: "/images/porsche-yellow.jpg", title: "Porsche 911 Turbo S — Detallado", category: "Detallado", span: "wide", height: "h-72 md:h-80" },
  { src: "/images/bmw-m4-gasstation.jpg", title: "BMW M4 — Cerámica 9H", category: "Detallado", span: "tall", height: "h-96 md:h-[26rem]" },
  { src: "/images/damage-white-bumper.jpg", title: "Nissan Versa — Reconstrucción", category: "Latonería", span: "normal", height: "h-56 md:h-64" },
  { src: "/images/supra-black-tokyo.jpg", title: "Toyota Supra — Full body work", category: "Restauración", span: "normal", height: "h-72 md:h-80" },
  { src: "/images/audi-s5-garage.jpg", title: "Audi S5 — Latonería y pintura", category: "Latonería", span: "wide", height: "h-64 md:h-72" },
  { src: "/images/polishing-red.jpg", title: "Mazda — Pulido multietapa", category: "Detallado", span: "tall", height: "h-96 md:h-[26rem]" },
  { src: "/images/porsche-black-rear.jpg", title: "Porsche 911 — Acabado mate", category: "Pintura", span: "normal", height: "h-56 md:h-64" },
  { src: "/images/bmw-white-studio.jpg", title: "BMW M4 GTS — Estudio final", category: "Pintura", span: "normal", height: "h-56 md:h-64" },
  { src: "/images/mclaren-orange-dark.jpg", title: "McLaren — Protección total", category: "Restauración", span: "normal", height: "h-56 md:h-64" },
]

export type Job = {
  id: string
  vehicle: string
  plate: string
  service: string
  description: string
  status: "Entregado" | "En proceso"
  date: string
  before: string
  after: string
}

export const JOBS: Job[] = [
  {
    id: "JOB-2417",
    vehicle: "BMW M4 Competition",
    plate: "KXZ·042",
    service: "Latonería + Pintura",
    description: "Reconstrucción de bumper delantero, igualación de color Blanco Alpine y pulido de entrega.",
    status: "Entregado",
    date: "12 Jun 2026",
    before: "/images/damage-white-bumper.jpg",
    after: "/images/bmw-m4-garage.jpg",
  },
  {
    id: "JOB-2431",
    vehicle: "Toyota Supra MK4",
    plate: "JDM·1994",
    service: "Corrección + Cerámica",
    description: "Eliminación de rayones profundos en puerta, corrección multietapa y coating cerámico 9H.",
    status: "Entregado",
    date: "28 Jun 2026",
    before: "/images/damage-red-scratch.jpg",
    after: "/images/ceramic-red.jpg",
  },
  {
    id: "JOB-2440",
    vehicle: "Nissan GT-R R35",
    plate: "GTR·R35",
    service: "Restauración de panel",
    description: "Preparación completa de panel lateral, masillado fino y pintura perla con curado en cabina.",
    status: "En proceso",
    date: "Jul 2026",
    before: "/images/bodywork-filler.jpg",
    after: "/images/gtr-night-rain.jpg",
  },
]

export const TESTIMONIALS = [
  {
    name: "Camilo Rodríguez",
    vehicle: "BMW Serie 3",
    text: "El carro quedó mejor que cuando lo saqué del concesionario. La igualación del color es perfecta y me entregaron dos días antes de lo prometido.",
    initials: "CR",
  },
  {
    name: "Valentina Torres",
    vehicle: "Mazda CX-30",
    text: "Después del choque pensé que nunca volvería a verse igual. En Serviautos hicieron magia: no se nota absolutamente nada. Atención de otro nivel.",
    initials: "VT",
  },
  {
    name: "Andrés Peña",
    vehicle: "Toyota Supra",
    text: "Para un carro de colección solo confío en ellos. Documentaron todo el proceso con fotos y el resultado superó lo que imaginaba.",
    initials: "AP",
  },
  {
    name: "Mariana Gutiérrez",
    vehicle: "Audi Q3",
    text: "El peritaje fue clarísimo, el presupuesto sin letra pequeña y la entrega impecable. El detallado interior parece de auto nuevo.",
    initials: "MG",
  },
  {
    name: "Julián Castro",
    vehicle: "Mercedes GLC",
    text: "La cerámica cumplió lo prometido: un año después el agua sigue resbalando igual. Profesionales de verdad, se nota la experiencia.",
    initials: "JC",
  },
  {
    name: "Sofía Ramírez",
    vehicle: "Porsche Macan",
    text: "Me atendieron como si fuera el único cliente del taller. Cada detalle cuidado, cada fecha cumplida. No los cambio por nadie en Bogotá.",
    initials: "SR",
  },
]

export const COUNTERS = [
  { value: 15, suffix: "+", label: "Años de experiencia" },
  { value: 4200, suffix: "+", label: "Vehículos restaurados" },
  { value: 300, suffix: "+", label: "Reseñas de 5 estrellas" },
  { value: 98, suffix: "%", label: "Clientes que regresan" },
]

export const WORKSHOP_SLIDES = [
  { src: "/images/booth-painter-bumper.jpg", title: "Cabina de pintura", caption: "Presurizada · Flujo vertical · Horno de curado" },
  { src: "/images/bodywork-filler.jpg", title: "Preparación de superficie", caption: "Masillado fino · Lijado progresivo" },
  { src: "/images/booth-painter-red.jpg", title: "Aplicación de color", caption: "Espectrofotómetro · Igualación exacta" },
  { src: "/images/welding-sparks.jpg", title: "Soldadura estructural", caption: "MIG / TIG · Banca de medición" },
  { src: "/images/polishing-rupes.jpg", title: "Corrección y pulido", caption: "Multietapa · Acabado espejo" },
  { src: "/images/ceramic-red.jpg", title: "Protección cerámica", caption: "Coating 9H · Brillo permanente" },
]

export const FAQS = [
  {
    q: "¿Cuánto tiempo tarda una reparación de latonería y pintura?",
    a: "Depende del daño: un bumper suele tomar de 2 a 4 días hábiles, mientras una restauración completa puede tomar de 2 a 4 semanas. En la valoración te damos una fecha de entrega exacta — y la cumplimos.",
  },
  {
    q: "¿La pintura quedará exactamente del mismo color?",
    a: "Sí. Usamos espectrofotómetro para leer el color real de tu vehículo y computador para igualarlo, considerando el desgaste natural de la pintura. El acabado se difumina en paneles adyacentes para una transición invisible.",
  },
  {
    q: "¿Ofrecen garantía sobre los trabajos?",
    a: "Todos nuestros trabajos de pintura tienen garantía escrita de 12 meses contra defectos de aplicación, y los recubrimientos cerámicos cuentan con garantía de hasta 5 años según el plan elegido.",
  },
  {
    q: "¿Trabajan con aseguradoras?",
    a: "Sí, gestionamos reclamaciones con las principales aseguradoras de Colombia. Te acompañamos en el proceso de peritaje, documentación y aprobación del siniestro.",
  },
  {
    q: "¿Puedo enviar fotos del daño para una cotización previa?",
    a: "Claro. Puedes subir las fotos de tu vehículo desde esta misma página o enviarlas por WhatsApp. Te respondemos con una valoración preliminar en menos de 24 horas hábiles.",
  },
  {
    q: "¿Qué incluye el recubrimiento cerámico?",
    a: "Incluye descontaminación completa de la pintura, corrección de una etapa, aplicación del coating 9H en capas y una sesión de mantenimiento gratuita a los 6 meses.",
  },
]

export const VEHICLE_BRANDS: Record<string, string[]> = {
  BMW: ["Serie 1", "Serie 3", "Serie 5", "M2", "M3", "M4", "X3", "X5"],
  Mercedes: ["Clase A", "Clase C", "Clase E", "AMG GT", "GLA", "GLC", "GLE"],
  Audi: ["A3", "A4", "A5", "Q3", "Q5", "RS6", "TT"],
  Porsche: ["911", "Cayman", "Boxster", "Macan", "Cayenne", "Panamera", "Taycan"],
  Toyota: ["Corolla", "Camry", "Supra", "Hilux", "Fortuner", "Land Cruiser"],
  Nissan: ["Sentra", "Versa", "GT-R", "370Z", "Frontier", "X-Trail"],
  Mazda: ["Mazda 2", "Mazda 3", "Mazda 6", "CX-3", "CX-30", "CX-5", "MX-5"],
  Chevrolet: ["Onix", "Tracker", "Equinox", "Captiva", "Camaro", "Silverado"],
  Renault: ["Clio", "Sandero", "Duster", "Koleos", "Megane"],
  Kia: ["Picanto", "Cerato", "Sportage", "Seltos", "Sorento"],
  Hyundai: ["Accent", "Elantra", "Tucson", "Santa Fe", "Kona"],
  Otro: ["Otro modelo"],
}

export const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00",
]
