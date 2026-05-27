// ============================================================
//  DEUTERIOTECH — TEMPLATE: PREMIUM
//  El más completo. Sirve para cualquier rubro.
// ============================================================

export default {
  nombre:      "Nexus Studio",
  rubro:       "Agencia Digital",
  descripcion: "Diseño, tecnología y estrategia para marcas que quieren crecer.",
  logo:        "/logo.png",
  favicon:     "/favicon.ico",

  whatsapp:    "5491134149059",
  telefono:    "+54 9 11 3414-9059",
  email:       "hola@nexusstudio.com",
  instagram:   "nexusstudio",
  linkedin:    "nexusstudio",
  direccion:   "Palermo, Buenos Aires",
  mapa:        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.9!2d-58.4!3d-34.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzAwLjAiUyA1OMKwMjQnMDAuMCJX!5e0!3m2!1ses!2sar!4v1",

  hero: {
    titulo:    "Creamos experiencias digitales que transforman negocios",
    subtitulo: "Diseño estratégico, desarrollo web y marketing digital para marcas con visión.",
    cta:       "Empezar proyecto",
    ctaSecundario: "Ver nuestro trabajo",
    imagen:    "/hero.jpg",
    video:     "",
  },

  servicios: [
    { icono: "◈", titulo: "Diseño Web",        descripcion: "Sitios que convierten visitantes en clientes.", precio: "Desde $500 USD", badge: "" },
    { icono: "⚡", titulo: "Desarrollo",        descripcion: "Apps y plataformas a medida con tecnología moderna.", precio: "Desde $1.200 USD", badge: "Popular" },
    { icono: "◉", titulo: "Branding",          descripcion: "Identidad visual completa que te diferencia.", precio: "Desde $400 USD", badge: "" },
    { icono: "✦", titulo: "Marketing Digital", descripcion: "Estrategia y ejecución para crecer online.", precio: "Desde $300 USD/mes", badge: "Nuevo" },
    { icono: "⬡", titulo: "SEO",               descripcion: "Posicionamiento orgánico para aparecer primero.", precio: "Desde $200 USD/mes", badge: "" },
    { icono: "★", titulo: "Consultoría",       descripcion: "Estrategia digital para tomar mejores decisiones.", precio: "Desde $150 USD/h", badge: "" },
  ],

  proceso: [
    { num: "01", titulo: "Descubrimiento",  descripcion: "Entendemos tu negocio, objetivos y audiencia en profundidad.", icono: "◈" },
    { num: "02", titulo: "Estrategia",      descripcion: "Definimos la hoja de ruta y las mejores soluciones para tu caso.", icono: "◉" },
    { num: "03", titulo: "Diseño",          descripcion: "Creamos las propuestas visuales y las refinamos con tu feedback.", icono: "✦" },
    { num: "04", titulo: "Desarrollo",      descripcion: "Construimos la solución con las mejores tecnologías disponibles.", icono: "⚡" },
    { num: "05", titulo: "Lanzamiento",     descripcion: "Desplegamos, optimizamos y te acompañamos en el inicio.", icono: "🚀" },
  ],

  equipo: [
    { nombre: "Franco Suárez",    rol: "CEO & Diseñador",     foto: "/team1.jpg", linkedin: "francosuarez", instagram: "franco.design" },
    { nombre: "Valentina López",  rol: "Desarrolladora Full Stack", foto: "/team2.jpg", linkedin: "valentinadev", instagram: "" },
    { nombre: "Matías Fernández", rol: "Marketing & SEO",     foto: "/team3.jpg", linkedin: "matiasfernandez", instagram: "matias.mkt" },
  ],

  planes: [
    {
      nombre:    "Starter",
      precio:    "$500",
      moneda:    "USD",
      periodo:   "único",
      descripcion: "Para emprendedores que recién empiezan",
      destacado: false,
      items: [
        "Landing page de 1 página",
        "Diseño responsive",
        "Formulario de contacto",
        "Integración WhatsApp",
        "1 revisión incluida",
      ],
      cta: "Empezar",
    },
    {
      nombre:    "Pro",
      precio:    "$1.200",
      moneda:    "USD",
      periodo:   "único",
      descripcion: "Para empresas que quieren destacar",
      destacado: true,
      items: [
        "Sitio web completo (hasta 6 secciones)",
        "Diseño premium personalizado",
        "Blog integrado",
        "SEO básico incluido",
        "Google Analytics",
        "3 revisiones incluidas",
        "Soporte 30 días",
      ],
      cta: "El más elegido",
    },
    {
      nombre:    "Elite",
      precio:    "$2.500",
      moneda:    "USD",
      periodo:   "único",
      descripcion: "Para marcas que no se conforman con menos",
      destacado: false,
      items: [
        "Todo lo del plan Pro",
        "E-commerce o app web",
        "Branding completo",
        "Estrategia de contenidos",
        "Campañas Google/Meta",
        "Revisiones ilimitadas",
        "Soporte 90 días",
      ],
      cta: "Contactar",
    },
  ],

  faq: [
    { pregunta: "¿Cuánto tiempo tarda un proyecto?",         respuesta: "Depende del alcance. Una landing page tarda 1-2 semanas. Un sitio completo entre 3-6 semanas. Te damos un cronograma detallado antes de empezar." },
    { pregunta: "¿Qué necesito para empezar?",               respuesta: "Solo una idea y ganas. Nosotros te guiamos en cada paso: desde el concepto hasta el lanzamiento." },
    { pregunta: "¿Puedo editar el sitio yo mismo?",          respuesta: "Sí. Todos nuestros sitios incluyen un panel de administración simple donde podés actualizar textos, imágenes y más sin tocar código." },
    { pregunta: "¿El precio incluye el hosting?",            respuesta: "El desarrollo no incluye hosting, pero te asesoramos sobre las mejores opciones según tu presupuesto (desde gratis hasta corporativo)." },
    { pregunta: "¿Hacen mantenimiento después del lanzamiento?", respuesta: "Sí, ofrecemos planes de mantenimiento mensual que incluyen actualizaciones, backups y soporte técnico." },
    { pregunta: "¿Trabajan con clientes de todo el mundo?",  respuesta: "Absolutamente. Trabajamos 100% de forma remota con clientes de Argentina, España, México y más países." },
  ],

  sobre: {
    titulo:  "Somos Nexus Studio",
    texto:   "Un equipo apasionado por el diseño y la tecnología. Desde 2018 ayudamos a empresas y emprendedores a construir su presencia digital con estrategia, creatividad y código de calidad.",
    imagen:  "/about.jpg",
    stats: [
      { num: "6+",   label: "Años de experiencia" },
      { num: "150+", label: "Proyectos entregados" },
      { num: "98%",  label: "Clientes satisfechos" },
      { num: "12",   label: "Países alcanzados" },
    ],
  },

  trabajos: [
    { imagen: "/work1.jpg", titulo: "App Fintech",        categoria: "Desarrollo",  descripcion: "Plataforma de pagos para LATAM" },
    { imagen: "/work2.jpg", titulo: "E-commerce Moda",    categoria: "Web",         descripcion: "Tienda online con +500 productos" },
    { imagen: "/work3.jpg", titulo: "Branding Café",      categoria: "Branding",    descripcion: "Identidad visual completa" },
    { imagen: "/work4.jpg", titulo: "Dashboard SaaS",     categoria: "Desarrollo",  descripcion: "Panel de analytics en tiempo real" },
    { imagen: "/work5.jpg", titulo: "Landing Inmobiliaria","categoria": "Web",       descripcion: "+200% conversión vs anterior" },
    { imagen: "/work6.jpg", titulo: "App Nutrición",      categoria: "Desarrollo",  descripcion: "iOS y Android con 10k usuarios" },
  ],

  testimonios: [
    { nombre: "Carolina M.", empresa: "CEO, Bloom Agency",       foto: "/testi1.jpg", texto: "Nexus transformó nuestra presencia digital por completo. Las conversiones subieron 180% en el primer mes.", estrellas: 5 },
    { nombre: "Rodrigo P.",  empresa: "Fundador, TechStart",     foto: "/testi2.jpg", texto: "El mejor equipo con el que trabajé. Profesionales, creativos y muy atentos a los detalles.", estrellas: 5 },
    { nombre: "Luciana V.",  empresa: "Directora, Estudio Krea", foto: "/testi3.jpg", texto: "Entregaron en tiempo y forma. El resultado superó todas nuestras expectativas.", estrellas: 5 },
  ],

  colores: {
    primario:   "#050510",
    secundario: "#0D0D2B",
    acento:     "#6C63FF",
    acento2:    "#00D4FF",
    texto:      "#F0F0FF",
    textoSuave: "#8888BB",
    borde:      "#1A1A3E",
  },

  fuentes: {
    display: "Raleway",
    body:    "Inter",
  },

  seo: {
    titulo:      "Nexus Studio | Agencia Digital en Buenos Aires",
    descripcion: "Diseño web, desarrollo y marketing digital en Buenos Aires. Transformamos tu negocio con estrategia y tecnología.",
    keywords:    "agencia digital buenos aires, diseño web, desarrollo web, marketing digital argentina",
    ogImagen:    "/og.jpg",
  },
}
