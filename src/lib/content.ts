/**
 * Contenido real de 2S Consulting extraído de https://www.2sconsulting.es/
 * (home, Sobre nosotros, Metodología Creactive Thinking, Soluciones, Clientes y Contacto).
 * Centralizado aquí para que los componentes sean solo presentación.
 */

export const SITE = "https://www.2sconsulting.es";

export const contact = {
  phone: "+34 974 429 208",
  phoneHref: "tel:+34974429208",
  whatsappHref:
    "https://wa.me/34974429208?text=Hola%202S%20Consulting%2C%20me%20gustar%C3%ADa%20hablar%20con%20vosotros.",
  email: "info@2sconsulting.es",
  emailHref: "mailto:info@2sconsulting.es",
  offices: [
    {
      name: "Binéfar",
      lines: ["C/ Huesca, 2, 1ºA", "22500 Binéfar (Huesca)"],
      mapHref:
        "https://www.google.com/maps/search/?api=1&query=C%2F+Huesca+2+22500+Bin%C3%A9far+Huesca",
    },
    {
      name: "Parque Tecnológico Walqa",
      lines: ["Ed. Servicios Generales. Ctra. N-330a, km 566", "22197 Cuarte (Huesca)"],
      mapHref:
        "https://www.google.com/maps/search/?api=1&query=Parque+Tecnol%C3%B3gico+Walqa+Cuarte+Huesca",
    },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/2sconsulting-es/",
    facebook: "https://es-es.facebook.com/2Sconsulting/",
    twitter: "https://twitter.com/2sconsulting",
  },
} as const;

export const nav = [
  { label: "Soluciones", href: "#soluciones" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Clientes", href: "#clientes" },
  { label: "Nosotros", href: "#equipo" },
  { label: "Blog", href: `${SITE}/blog`, external: true },
] as const;

export const stats = [
  { value: "+20 años", label: "asesorando empresas (desde 2005)" },
  { value: "+40", label: "empresas que confían en nosotros" },
  { value: "8/10", label: "clientes nos recomendarían" },
  { value: "75", label: "Índice NPS (encuesta 2020)" },
] as const;

/** Los dos caminos de entrada que ya propone la web actual. */
export const paths = [
  {
    id: "transformar",
    tab: "Ya tengo una empresa",
    title: "Transformamos tu empresa",
    question:
      "¿Cuántos procesos, herramientas, productos o servicios podrían mejorar en tu empresa?",
    steps: [
      "Estudiamos el estado de madurez de tu empresa frente a la innovación",
      "Proponemos mejoras y las priorizamos",
      "Creamos los protocolos y procesos para poder implantarlas",
      "Implantamos esos protocolos y procesos y equilibramos tu empresa",
      "Hacemos seguimiento y los mejoramos",
      "Innovamos de forma continuada y sostenible",
    ],
    promise: "Mejoramos tu empresa hasta que funciona de forma independiente.",
    href: `${SITE}/info/transformamos-tu-empresa`,
  },
  {
    id: "crear",
    tab: "Tengo una idea de negocio",
    title: "Creamos tu proyecto desde cero",
    question: "¿Tienes una idea de negocio en mente? La hacemos realidad contigo.",
    steps: [
      "Investigamos, conocemos y analizamos",
      "Diseñamos tu producto o servicio contigo, con tus clientes y con tus usuarios",
      "Lo desarrollamos todos juntos",
      "Estudiamos la mejor forma de lanzarlo al mercado y la llevamos a cabo",
      "Hacemos seguimiento y mejoramos todo lo anterior",
    ],
    promise: "Juntos creamos experiencias únicas.",
    href: `${SITE}/info/creamos-tu-proyecto-desde-cero`,
  },
] as const;

export const method = {
  levels: [
    {
      level: "Nivel 1",
      name: "Organización abocada al fracaso",
      text: "No detecta sus necesidades o problemas y, si los detecta, no tiene el conocimiento para resolverlos. Ante un cambio de paradigma, es la primera en caer.",
    },
    {
      level: "Nivel 2",
      name: "Organización reactiva",
      text: "Detecta y afronta sus problemas, pero solo llega a lo urgente. Su día a día se basa en la supervivencia.",
    },
    {
      level: "Nivel 3",
      name: "Organización en equilibrio",
      text: "Tiene el conocimiento para dar la solución correcta a cada necesidad. Está lista para crear, desarrollar ideas e innovar.",
    },
  ],
  steps: [
    { name: "Cultura", text: "Igualar el conocimiento a las necesidades o problemas." },
    { name: "Equilibrio", text: "Equilibrar la organización." },
    { name: "Mejora", text: "Hacer crecer la organización." },
  ],
  keys: [
    "Correcto funcionamiento y organización interna",
    "Clara definición del público y los objetivos",
    "Marketing implantado a partir de la estrategia",
    "Seguimiento y formación en todas las acciones",
  ],
  href: `${SITE}/info/creactive-thinking-nuestra-metodologia-de-trabajo`,
} as const;

export const solutions = [
  {
    id: "innovacion",
    title: "Innovación y Estrategia",
    summary: "Analizamos tu empresa y la hacemos crecer desde dentro.",
    services: [
      "Management y mejora continua",
      "Innovación y creatividad (Design Thinking)",
      "Experiencia de usuario (UX)",
      "Diseño de producto",
      "Diseño de servicios",
      "Diseño y desarrollo de nuevos proyectos",
      "Formación para empresas",
    ],
    href: `${SITE}/info/innovacion-y-estrategia`,
  },
  {
    id: "digital",
    title: "Transformación Digital y e-Business",
    summary: "Afianzamos tu presencia en internet y digitalizamos tu gestión.",
    services: [
      "Webs a medida, CMS y comercio electrónico",
      "Aplicaciones a medida y en movilidad",
      "Soluciones de gestión empresarial",
      "Diseño de negocio digital y analítica",
      "Marketing digital: captación y conversión",
      "UI, UX, research y user testing",
    ],
    href: `${SITE}/info/transformacion-y-negocio-digital`,
  },
  {
    id: "marketing",
    title: "Marketing Creativo 360º",
    summary: "Un plan de marketing operativo para que cada acción tenga un fin.",
    services: [
      "Branding e imagen corporativa",
      "Diseño web y e-commerce",
      "SEO y campañas SEM",
      "Social media y email marketing",
      "Comunicación y gráfica publicitaria",
      "Vídeo corporativo y videomarketing",
      "Content management",
      "Packaging y diseño de producto",
    ],
    href: `${SITE}/info/planes-de-marketing-operativo-para-empresas`,
  },
] as const;

export const testimonials = [
  {
    quote:
      "Llevamos trabajando con vosotros años y os recomendamos porque sois proactivos, dinámicos y nos hacéis parar a pensar y debatir.",
    name: "Carmen Carrasquer",
    role: "Centro de Servicios Agrícolas",
  },
  {
    quote:
      "Hemos conseguido dar una imagen más profesional, dinámica y actual; al mismo tiempo hemos mejorado notablemente toda nuestra política de comunicación…",
    name: "Javier Folch",
    role: "Director, Asaja Huesca",
  },
  {
    quote: "Poco a poco, hemos conseguido cambiar la imagen e implantar métodos de trabajo.",
    name: "Alfonso Ruiz",
    role: "Director General, Pinturas Lepanto S.A.",
  },
  {
    quote:
      "Nos habéis ayudado mucho a la hora de crear la imagen de nuestra empresa, darnos a conocer, y en otros muchos consejos y ayuda (…) Confianza 100%.",
    name: "Antonio Sánchez",
    role: "Gerente, Style and Dog",
  },
  {
    quote: "Experiencia muy buena. Muy eficientes. Profesionales 100%.",
    name: "Beatriz Sampietro",
    role: "Academia Técnica Oscense",
  },
  {
    quote: "Profesionalidad, cercanía y asesoramiento.",
    name: "Mari Carmen",
    role: "Casa Tejedor",
  },
] as const;

export const clients = [
  "Pinturas Lepanto",
  "Asaja Huesca",
  "SD Huesca",
  "Centro de Servicios Agrícolas",
  "Academia Técnica Oscense",
  "Comarca de la Litera",
  "Style and Dog",
  "River Guru",
  "Alquézar Aventura",
  "Fertiplan",
  "Laber Fruits",
  "TISA Internacional",
  "Carnes Soldevilla",
  "Aragonesa de Olivos",
  "IBC Climatización",
  "Mazas Maquinaria",
  "Grupo García",
  "Casa Tejedor",
  "Electrobín",
  "Algatec",
] as const;

export const team = [
  {
    name: "Ángel Carrasquer",
    role: "CEO",
    bio: "Project Manager, UX, Product & Service Designer y docente en la Universidad de Zaragoza.",
    initials: "ÁC",
  },
  {
    name: "José Manuel Pérez",
    role: "CTO",
    bio: "Experto en desarrollo y programación.",
    initials: "JM",
  },
] as const;

export const brands = [
  { name: "OneStudio", desc: "Innovación & Estrategia", href: "https://www.onestudiodesign.com/" },
  { name: "Esepestudio", desc: "Soluciones TIC", href: "https://www.esepestudio.com/" },
  { name: "2Spacios", desc: "Marketing creativo", href: "http://www.2spacios.com" },
  { name: "Senciweb", desc: "Webs", href: "http://www.senciweb.com/" },
] as const;

export const legal = [
  { label: "Aviso legal y privacidad", href: `${SITE}/info/aviso-legal-y-politica-de-privacidad` },
  { label: "Política de cookies", href: `${SITE}/info/politica-de-cookies` },
  { label: "Trabaja con nosotros", href: `${SITE}/info/buscamos-talento` },
] as const;
