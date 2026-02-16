/**
 * es.ts - Traducciones en español (idioma por defecto)
 *
 * Este archivo define TODOS los textos del sitio en español.
 * Es el archivo de referencia: los demás idiomas (en.ts, fr.ts)
 * deben tener exactamente la misma estructura.
 *
 * Organización: cada sección del sitio tiene su propio objeto.
 */
export const es = {
  // Título de la página (aparece en la pestaña del navegador)
  siteTitle: "Acacias y Pinos | Cabañas de Lujo en Mar Azul",

  // --- Barra de navegación ---
  nav: {
    home: "Inicio",
    cabins: "Las Cabañas",
    experience: "Experiencia",
    location: "Ubicación",
    book: "Reservar",
    brandSubtitle: "Luxury Cabins",
  },

  // --- Sección Hero (portada) ---
  hero: {
    badge: "Mar Azul, Argentina",
    titleLine1: "Noches de",
    titleLine2: "Silencio & Lujo",
    description:
      "Un refugio íntimo donde la arquitectura se funde con la oscuridad del bosque. Descubrí la elegancia de lo simple.",
    scrollText: "Descubrir",
    imageAlt: "Cabañas de madera en un bosque de pinos con niebla",
  },

  // --- Formulario de reserva ---
  booking: {
    arrival: "Llegada",
    departure: "Salida",
    guests: "Huéspedes",
    guestOptions: ["2 Adultos", "4 Adultos", "6 Adultos"],
    search: "Consultar",
    datePlaceholder: "Seleccionar fecha",
  },

  // --- Sección Experiencia ---
  experience: {
    label: "La Experiencia",
    titleLine1: "Donde el tiempo",
    titleLine2: "se detiene.",
    description:
      "Mar Azul es un estado mental. Nuestras residencias fueron esculpidas respetando la topografía original, integrándose en las sombras y luces del paisaje nocturno.",
    stat: "400m",
    statDescription:
      "La distancia justa para escuchar el mar desde la tranquilidad del bosque.",
    immersionLine1: "Inmersión",
    immersionLine2: "Total",
    imageAlt1: "Detalle de piñas en el suelo del bosque",
    imageAlt2: "Luz del sol filtrándose entre pinos",
    amenities: [
      {
        icon: "wifi",
        title: "Conectividad Premium",
        description:
          "Starlink de alta velocidad para quienes necesitan seguir conectados.",
      },
      {
        icon: "fireplace",
        title: "Hogar a Leña",
        description:
          "El corazón de la cabaña, perfecto para noches de vino y lectura.",
      },
    ],
    viewResidences: "Ver Residencias",
  },

  // --- Sección Cabañas ---
  cabins: {
    label: "Nuestros Espacios",
    title: "Elegí tu refugio",
    description:
      "Arquitectura que respeta el silencio. Espacios diseñados para la intimidad, con materiales nobles y detalles de categoría.",
    premiumBadge: "Premium Choice",
    viewDetails: "Ver Detalles",
    items: [
      {
        name: "Acacia",
        subtitle: "Suite Romántica",
        description:
          "Monoambiente de lujo con jacuzzi doble integrado y ventanales de piso a techo que invitan al bosque a entrar.",
        imageAlt:
          "Exterior de una cabaña rústica moderna con grandes ventanales",
        features: [
          { icon: "bed", text: "King" },
          { icon: "hot_tub", text: "Jacuzzi" },
        ],
        capacity: "2 Pax",
        isPremium: false,
      },
      {
        name: "Pino",
        subtitle: "Family & Friends",
        description:
          "Dos plantas de puro confort. Cocina gourmet completa, living expandido y un hogar a leña central.",
        imageAlt: "Interior acogedor con sala de estar y chimenea",
        features: [
          { icon: "meeting_room", text: "2 Hab" },
          { icon: "deck", text: "Deck XL" },
        ],
        capacity: "4-5 Pax",
        isPremium: true,
      },
      {
        name: "Ciprés",
        subtitle: "Grand Residence",
        description:
          "Nuestra joya en altura. Privacidad absoluta entre las copas de los árboles con terraza panorámica.",
        imageAlt: "Deck de madera con sillas mirando al bosque",
        features: [
          { icon: "king_bed", text: "3 Hab" },
          { icon: "outdoor_grill", text: "Parrilla" },
        ],
        capacity: "6 Pax",
        isPremium: false,
      },
    ],
  },

  // --- Sección Ubicación ---
  location: {
    label: "Ubicación Privilegiada",
    title: "El bosque es tu jardín",
    description:
      "Calle 41 y Mar del Plata. Un enclave estratégico: lo suficientemente lejos para el silencio, lo suficientemente cerca para caminar a la playa (400m).",
    mapAlt: "Ubicación en el mapa de Mar Azul",
    transport: [
      {
        icon: "directions_car",
        title: "Llegada en Auto",
        description:
          "Acceso directo por Ruta 11 Km 423. Estacionamiento privado cubierto incluido.",
      },
      {
        icon: "flight",
        title: "Desde el Aeropuerto",
        description:
          "Coordinamos traslados privados desde Villa Gesell o Mar del Plata.",
      },
    ],
    openMaps: "Abrir en Google Maps",
  },

  // --- Sección CTA (llamada a la acción) ---
  cta: {
    title: "Reservá tu Pausa.",
    description:
      "La disponibilidad es limitada. Asegurá tu estancia en el paraíso con tarifas preferenciales por reserva directa.",
    bookButton: "Reservar Estadía",
    whatsappButton: "Concierge 24/7",
    bgAlt: "Textura de bosque de pinos",
  },

  // --- Páginas de detalle de cabañas ---
  cabinDetail: {
    backToHome: "Volver al inicio",
    enlargeImage: "Ampliar imagen",
    closeImage: "Cerrar",
    features: "Características",
    gallery: "Galería",
    amenitiesTitle: "Comodidades incluidas",
    bookThisCabin: "Reservar esta cabaña",
    otherCabins: "Otras cabañas",
    viewCabin: "Ver cabaña",
    priceFrom: "Desde",
    perNight: "/ noche",
    cabins: {
      acacia: {
        heroTitle: "Cabaña Acacia",
        heroSubtitle: "Suite Romántica para Dos",
        longDescription:
          "Un refugio íntimo diseñado para parejas que buscan desconectarse del mundo. La Cabaña Acacia combina la calidez de la madera con un diseño minimalista que maximiza la luz natural a través de ventanales de piso a techo. El jacuzzi doble integrado al ambiente principal convierte cada noche en una experiencia única, con vista directa al bosque de pinos.",
        highlights: [
          { icon: "bed", title: "Cama King Size", description: "Colchón premium con ropa de cama de algodón egipcio 600 hilos." },
          { icon: "hot_tub", title: "Jacuzzi Doble", description: "Jacuzzi integrado al ambiente con vista panorámica al bosque." },
          { icon: "kitchen", title: "Kitchenette Gourmet", description: "Equipada con cafetera Nespresso, minibar y utensilios premium." },
          { icon: "wifi", title: "WiFi Starlink", description: "Internet de alta velocidad para mantenerte conectado si lo deseás." },
          { icon: "ac_unit", title: "Clima Controlado", description: "Aire acondicionado frío/calor y calefacción por losa radiante." },
          { icon: "speaker", title: "Audio Bluetooth", description: "Parlante Marshall para ambientar tu estadía con tu música favorita." },
        ],
        price: "AR$ 85.000",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Exterior de la cabaña Acacia" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwPj4JlIlonLikCeFaDR6tNiXJukeFH1_DJV8S8LQSEU0F-Rm9JJfKTvPPs2g994zUWhVTDYyU_3g43TFmWMBwVV7YiDUEE_cGhdHGq-KoG28DZ7Lhs_kzmJOH-eX7AtRsokZY_sRT1029a5MJyNcTAJmKjn4_fvN0-cx8DM8ceN8PiiA93mEbyJvblLAQZ1dEt0coSQs_7HNSPg3E0CwnZYTyChJsS0L0xQKxAGsOBm38rVCkYHBXGsOngVdOZNvoOaShWqnVQoZo", alt: "Detalles del interior" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0ofIn-r7mBBGAJq5bNLZza-iJtpeBjlIz6zqYrm15ms3T5Ip9nWeMafmkRJYIXs_uwcrbEspRAkcNY4RorY78QxTKLvlewtZtFpURoj7nQ1oEoeBuQHd87-kbnuFllLICj_DeDPU0X5-TjC-LR7WjK0SiGW877Ffk3q0IdB5uEFHHEgmzcJe8uGlvDw6bdUwz5P-FWKurO9ZeSwuZwOVf_1PAKlEMfQnxBKmFQydxwQ-l1fuHrptaCmOsGTu7ZlAqp3U0c0dLI-E1", alt: "Vista al bosque desde la cabaña" },
        ],
      },
      pino: {
        heroTitle: "Cabaña Pino",
        heroSubtitle: "El Espacio Perfecto para Familia y Amigos",
        longDescription:
          "La Cabaña Pino es nuestra propuesta para quienes quieren compartir la experiencia del bosque sin renunciar al confort. Distribuida en dos plantas, ofrece un living expandido con hogar a leña central que se convierte en el corazón de la reunión familiar. La cocina gourmet completa y el deck XL con vista al pinar hacen de cada estadía un evento inolvidable.",
        highlights: [
          { icon: "meeting_room", title: "2 Habitaciones", description: "Una suite principal y una habitación doble, ambas con ropa de cama premium." },
          { icon: "deck", title: "Deck XL Privado", description: "Terraza de madera de 40m² con mesa, sillones y hamaca paraguaya." },
          { icon: "fireplace", title: "Hogar a Leña", description: "Chimenea central de doble cara visible desde el living y el comedor." },
          { icon: "kitchen", title: "Cocina Gourmet", description: "Completamente equipada con horno, anafe, heladera y vajilla premium." },
          { icon: "wifi", title: "WiFi Starlink", description: "Internet de alta velocidad en toda la cabaña y el deck." },
          { icon: "local_laundry_service", title: "Lavadero", description: "Lavarropas y tender para estadías largas." },
        ],
        price: "AR$ 120.000",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhoDgTZJyxf0dEmcP4LRYk9qpA8luWak3c7v63GKt0Uj4uc-X77xzbhM8suKFD_lRd7upZQKxMiEg7MNCDjy-fd3TUs1yQZ1_3fZvlcbqo7pYbaOXYjvwhBnkRyfmdp2BYmfmR9fUCLFj44XPSA39enPR07h18Hic4VRzPpJ3EDp7zUa4FQAZsMbVuKPhhCiGPQHBpXyLHK05WISOGpSx4EjDY_fjzqsE9G72yfW9fWV_mIbCcDT2IwWFUNbNluMSsxJt2fIIuBuT", alt: "Interior de la cabaña Pino" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Exterior rodeado de pinos" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKvuJa5sTkNgK9HCK1Dy0CKj5DFB4FdaPv8jmkl_qS-pwNswnU8OuHqW8h4_IgpUT0npLdkCMcBNC9yj6RKvRqEZpDdYT0oDOr4zF2E2iMYndFnaTWecAWvLsI-hu5cVAH9kBPLwUvXYx6svthVDLdFBLH2Ep8FKFzJ4HQ-1I16-YLLX-20nIeuN1g_hBjj3TR6zOtpSsi-DB5YhfEIQpmMm51Xfdz-lRUUwXmJSsh2mczsFrx-249Itjx9XuDn2WPNq7o6QnuYQYU", alt: "Deck con vista panorámica" },
        ],
      },
      cipres: {
        heroTitle: "Cabaña Ciprés",
        heroSubtitle: "La Grand Residence Entre las Copas",
        longDescription:
          "Nuestra joya arquitectónica. La Cabaña Ciprés se eleva entre las copas de los árboles ofreciendo una perspectiva única del bosque. Con tres habitaciones amplias, una terraza panorámica que abraza el cielo y una parrilla para los rituales del asado argentino, es el espacio ideal para familias o grupos de amigos que buscan privacidad absoluta sin sacrificar comodidad.",
        highlights: [
          { icon: "king_bed", title: "3 Habitaciones", description: "Suite principal con vestidor, dos habitaciones dobles con baño privado." },
          { icon: "outdoor_grill", title: "Parrilla Premium", description: "Parrilla de ladrillo cubierta con mesada y pileta integrada." },
          { icon: "balcony", title: "Terraza Panorámica", description: "Terraza en altura con vista 270° al bosque y al mar en el horizonte." },
          { icon: "fireplace", title: "Hogar a Leña", description: "Chimenea de piedra natural que calienta toda la planta principal." },
          { icon: "wifi", title: "WiFi Starlink", description: "Conectividad premium en todas las habitaciones y espacios exteriores." },
          { icon: "local_parking", title: "Estacionamiento", description: "Garage cubierto privado para dos vehículos." },
        ],
        price: "AR$ 165.000",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKvuJa5sTkNgK9HCK1Dy0CKj5DFB4FdaPv8jmkl_qS-pwNswnU8OuHqW8h4_IgpUT0npLdkCMcBNC9yj6RKvRqEZpDdYT0oDOr4zF2E2iMYndFnaTWecAWvLsI-hu5cVAH9kBPLwUvXYx6svthVDLdFBLH2Ep8FKFzJ4HQ-1I16-YLLX-20nIeuN1g_hBjj3TR6zOtpSsi-DB5YhfEIQpmMm51Xfdz-lRUUwXmJSsh2mczsFrx-249Itjx9XuDn2WPNq7o6QnuYQYU", alt: "Deck de madera con vista al bosque" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhoDgTZJyxf0dEmcP4LRYk9qpA8luWak3c7v63GKt0Uj4uc-X77xzbhM8suKFD_lRd7upZQKxMiEg7MNCDjy-fd3TUs1yQZ1_3fZvlcbqo7pYbaOXYjvwhBnkRyfmdp2BYmfmR9fUCLFj44XPSA39enPR07h18Hic4VRzPpJ3EDp7zUa4FQAZsMbVuKPhhCiGPQHBpXyLHK05WISOGpSx4EjDY_fjzqsE9G72yfW9fWV_mIbCcDT2IwWFUNbNluMSsxJt2fIIuBuT", alt: "Interior espacioso" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Terraza panorámica" },
        ],
      },
    },
  },

  // --- Pie de página ---
  footer: {
    description:
      "Una colección exclusiva de cabañas en Mar Azul. Diseñadas para quienes buscan silencio, sombra y un lujo despojado de excesos.",
    explore: "Explorar",
    exploreLinks: [
      { href: "#", label: "La Propiedad" },
      { href: "#cabanas", label: "Residencias" },
      { href: "#experiencia", label: "Lifestyle" },
      { href: "#reservar", label: "Reservas" },
    ],
    contact: "Contacto",
    copyright: "Acacias y Pinos. Luxury Collection.",
    privacy: "Privacidad",
    terms: "Términos",
  },
};
