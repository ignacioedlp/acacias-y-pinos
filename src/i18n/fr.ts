/**
 * fr.ts - Traductions en français
 *
 * Ce fichier doit suivre exactement la même structure que es.ts.
 * Chaque clé correspond à une section/composant du site.
 */
import type { es } from "./es";

// On type ceci avec la même forme que le fichier espagnol
// pour s'assurer de ne manquer aucune clé de traduction
export const fr: typeof es = {
  siteTitle: "Acacias & Pinos | Cabanes de Luxe à Mar Azul",

  nav: {
    home: "Accueil",
    cabins: "Les Cabanes",
    experience: "Expérience",
    location: "Emplacement",
    book: "Réserver",
    brandSubtitle: "Luxury Cabins",
  },

  hero: {
    badge: "Mar Azul, Argentine",
    titleLine1: "Nuits de",
    titleLine2: "Silence & Luxe",
    description:
      "Un refuge intime où l'architecture se fond dans l'obscurité de la forêt. Découvrez l'élégance de la simplicité.",
    scrollText: "Découvrir",
    imageAlt: "Cabanes en bois nichées dans une forêt de pins brumeuse",
  },

  booking: {
    arrival: "Arrivée",
    departure: "Départ",
    guests: "Voyageurs",
    guestOptions: ["2 Adultes", "4 Adultes", "6 Adultes"],
    search: "Rechercher",
    datePlaceholder: "Choisir une date",
  },

  experience: {
    label: "L'Expérience",
    titleLine1: "Où le temps",
    titleLine2: "s'arrête.",
    description:
      "Mar Azul est un état d'esprit. Nos résidences ont été sculptées en respectant la topographie originale, s'intégrant dans les ombres et lumières du paysage nocturne.",
    stat: "400m",
    statDescription:
      "La distance idéale pour entendre la mer depuis la tranquillité de la forêt.",
    immersionLine1: "Immersion",
    immersionLine2: "Totale",
    imageAlt1: "Gros plan de pommes de pin sur le sol de la forêt",
    imageAlt2: "Lumière du soleil filtrant à travers les pins",
    amenities: [
      {
        icon: "wifi",
        title: "Connectivité Premium",
        description:
          "Starlink haut débit pour ceux qui ont besoin de rester connectés.",
      },
      {
        icon: "fireplace",
        title: "Cheminée à Bois",
        description:
          "Le cœur de la cabane, parfait pour les soirées vin et lecture.",
      },
    ],
    viewResidences: "Voir les Résidences",
  },

  cabins: {
    label: "Nos Espaces",
    title: "Choisissez votre refuge",
    description:
      "Architecture qui respecte le silence. Espaces conçus pour l'intimité, avec des matériaux nobles et des finitions haut de gamme.",
    premiumBadge: "Choix Premium",
    viewDetails: "Voir Détails",
    items: [
      {
        name: "Acacia",
        subtitle: "Suite Romantique",
        description:
          "Studio de luxe avec jacuzzi double intégré et baies vitrées du sol au plafond qui invitent la forêt à entrer.",
        imageAlt:
          "Extérieur d'une cabane rustique moderne avec grandes fenêtres",
        features: [
          { icon: "bed", text: "King" },
          { icon: "hot_tub", text: "Jacuzzi" },
        ],
        capacity: "2 Pers",
        isPremium: false,
      },
      {
        name: "Pino",
        subtitle: "Famille & Amis",
        description:
          "Deux étages de pur confort. Cuisine gastronomique complète, salon étendu et cheminée à bois centrale.",
        imageAlt: "Intérieur chaleureux avec salon et cheminée",
        features: [
          { icon: "meeting_room", text: "2 Ch." },
          { icon: "deck", text: "Terrasse XL" },
        ],
        capacity: "4-5 Pers",
        isPremium: true,
      },
      {
        name: "Ciprés",
        subtitle: "Grande Résidence",
        description:
          "Notre joyau en hauteur. Intimité absolue parmi les cimes des arbres avec terrasse panoramique.",
        imageAlt: "Terrasse en bois avec chaises face à la forêt",
        features: [
          { icon: "king_bed", text: "3 Ch." },
          { icon: "outdoor_grill", text: "Barbecue" },
        ],
        capacity: "6 Pers",
        isPremium: false,
      },
    ],
  },

  location: {
    label: "Emplacement Privilégié",
    title: "La forêt est votre jardin",
    description:
      "Rue 41 et Mar del Plata. Un enclave stratégique : suffisamment loin pour le silence, suffisamment proche pour marcher jusqu'à la plage (400m).",
    mapAlt: "Emplacement sur la carte de Mar Azul",
    transport: [
      {
        icon: "directions_car",
        title: "En Voiture",
        description:
          "Accès direct par la Route 11 Km 423. Parking privé couvert inclus.",
      },
      {
        icon: "flight",
        title: "Depuis l'Aéroport",
        description:
          "Nous coordonnons des transferts privés depuis Villa Gesell ou Mar del Plata.",
      },
    ],
    openMaps: "Ouvrir dans Google Maps",
  },

  cta: {
    title: "Réservez votre Pause.",
    description:
      "La disponibilité est limitée. Assurez votre séjour au paradis avec des tarifs préférentiels en réservation directe.",
    bookButton: "Réserver un Séjour",
    whatsappButton: "Concierge 24/7",
    bgAlt: "Texture de fond de forêt de pins",
  },

  cabinDetail: {
    backToHome: "Retour à l'accueil",
    enlargeImage: "Agrandir l'image",
    closeImage: "Fermer",
    features: "Caractéristiques",
    gallery: "Galerie",
    amenitiesTitle: "Équipements inclus",
    bookThisCabin: "Réserver cette cabane",
    otherCabins: "Autres cabanes",
    viewCabin: "Voir la cabane",
    priceFrom: "À partir de",
    perNight: "/ nuit",
    cabins: {
      acacia: {
        heroTitle: "Cabane Acacia",
        heroSubtitle: "Suite Romantique pour Deux",
        longDescription:
          "Un refuge intime conçu pour les couples qui cherchent à se déconnecter du monde. La Cabane Acacia allie la chaleur du bois à un design minimaliste qui maximise la lumière naturelle grâce à des baies vitrées du sol au plafond. Le jacuzzi double intégré à l'espace principal transforme chaque soirée en une expérience unique, avec vue directe sur la forêt de pins.",
        highlights: [
          { icon: "bed", title: "Lit King Size", description: "Matelas premium avec linge de lit en coton égyptien 600 fils." },
          { icon: "hot_tub", title: "Jacuzzi Double", description: "Jacuzzi intégré à l'espace avec vue panoramique sur la forêt." },
          { icon: "kitchen", title: "Kitchenette Gourmet", description: "Équipée d'une machine Nespresso, minibar et ustensiles premium." },
          { icon: "wifi", title: "WiFi Starlink", description: "Internet haut débit pour rester connecté si vous le souhaitez." },
          { icon: "ac_unit", title: "Climatisation", description: "Climatisation réversible et chauffage au sol par rayonnement." },
          { icon: "speaker", title: "Audio Bluetooth", description: "Enceinte Marshall pour créer l'ambiance avec votre musique préférée." },
        ],
        price: "95 €",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Extérieur de la cabane Acacia" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwPj4JlIlonLikCeFaDR6tNiXJukeFH1_DJV8S8LQSEU0F-Rm9JJfKTvPPs2g994zUWhVTDYyU_3g43TFmWMBwVV7YiDUEE_cGhdHGq-KoG28DZ7Lhs_kzmJOH-eX7AtRsokZY_sRT1029a5MJyNcTAJmKjn4_fvN0-cx8DM8ceN8PiiA93mEbyJvblLAQZ1dEt0coSQs_7HNSPg3E0CwnZYTyChJsS0L0xQKxAGsOBm38rVCkYHBXGsOngVdOZNvoOaShWqnVQoZo", alt: "Détails intérieurs" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0ofIn-r7mBBGAJq5bNLZza-iJtpeBjlIz6zqYrm15ms3T5Ip9nWeMafmkRJYIXs_uwcrbEspRAkcNY4RorY78QxTKLvlewtZtFpURoj7nQ1oEoeBuQHd87-kbnuFllLICj_DeDPU0X5-TjC-LR7WjK0SiGW877Ffk3q0IdB5uEFHHEgmzcJe8uGlvDw6bdUwz5P-FWKurO9ZeSwuZwOVf_1PAKlEMfQnxBKmFQydxwQ-l1fuHrptaCmOsGTu7ZlAqp3U0c0dLI-E1", alt: "Vue sur la forêt depuis la cabane" },
        ],
      },
      pino: {
        heroTitle: "Cabane Pino",
        heroSubtitle: "L'Espace Parfait pour Famille et Amis",
        longDescription:
          "La Cabane Pino est notre proposition pour ceux qui veulent partager l'expérience de la forêt sans renoncer au confort. Répartie sur deux étages, elle offre un salon étendu avec une cheminée à bois centrale qui devient le cœur des réunions familiales. La cuisine gastronomique complète et la terrasse XL avec vue sur la pinède font de chaque séjour un événement inoubliable.",
        highlights: [
          { icon: "meeting_room", title: "2 Chambres", description: "Une suite parentale et une chambre double, toutes deux avec linge premium." },
          { icon: "deck", title: "Terrasse XL Privée", description: "Terrasse en bois de 40m² avec table, fauteuils et hamac." },
          { icon: "fireplace", title: "Cheminée à Bois", description: "Cheminée centrale double face visible depuis le salon et la salle à manger." },
          { icon: "kitchen", title: "Cuisine Gastronomique", description: "Entièrement équipée avec four, plaques, réfrigérateur et vaisselle premium." },
          { icon: "wifi", title: "WiFi Starlink", description: "Internet haut débit dans toute la cabane et sur la terrasse." },
          { icon: "local_laundry_service", title: "Buanderie", description: "Machine à laver et étendoir pour les longs séjours." },
        ],
        price: "135 €",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhoDgTZJyxf0dEmcP4LRYk9qpA8luWak3c7v63GKt0Uj4uc-X77xzbhM8suKFD_lRd7upZQKxMiEg7MNCDjy-fd3TUs1yQZ1_3fZvlcbqo7pYbaOXYjvwhBnkRyfmdp2BYmfmR9fUCLFj44XPSA39enPR07h18Hic4VRzPpJ3EDp7zUa4FQAZsMbVuKPhhCiGPQHBpXyLHK05WISOGpSx4EjDY_fjzqsE9G72yfW9fWV_mIbCcDT2IwWFUNbNluMSsxJt2fIIuBuT", alt: "Intérieur de la cabane Pino" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Entourée de pins" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKvuJa5sTkNgK9HCK1Dy0CKj5DFB4FdaPv8jmkl_qS-pwNswnU8OuHqW8h4_IgpUT0npLdkCMcBNC9yj6RKvRqEZpDdYT0oDOr4zF2E2iMYndFnaTWecAWvLsI-hu5cVAH9kBPLwUvXYx6svthVDLdFBLH2Ep8FKFzJ4HQ-1I16-YLLX-20nIeuN1g_hBjj3TR6zOtpSsi-DB5YhfEIQpmMm51Xfdz-lRUUwXmJSsh2mczsFrx-249Itjx9XuDn2WPNq7o6QnuYQYU", alt: "Terrasse avec vue panoramique" },
        ],
      },
      cipres: {
        heroTitle: "Cabane Ciprés",
        heroSubtitle: "La Grande Résidence Parmi les Cimes",
        longDescription:
          "Notre joyau architectural. La Cabane Ciprés s'élève parmi les cimes des arbres offrant une perspective unique de la forêt. Avec trois chambres spacieuses, une terrasse panoramique qui embrasse le ciel et un barbecue pour les rituels de l'asado argentin, c'est l'espace idéal pour les familles ou groupes d'amis recherchant une intimité absolue sans sacrifier le confort.",
        highlights: [
          { icon: "king_bed", title: "3 Chambres", description: "Suite parentale avec dressing, deux chambres doubles avec salle de bain privée." },
          { icon: "outdoor_grill", title: "Barbecue Premium", description: "Barbecue en briques avec plan de travail et évier intégré, couvert." },
          { icon: "balcony", title: "Terrasse Panoramique", description: "Terrasse en hauteur avec vue 270° sur la forêt et la mer à l'horizon." },
          { icon: "fireplace", title: "Cheminée à Bois", description: "Cheminée en pierre naturelle qui chauffe tout l'étage principal." },
          { icon: "wifi", title: "WiFi Starlink", description: "Connectivité premium dans toutes les chambres et espaces extérieurs." },
          { icon: "local_parking", title: "Parking", description: "Garage couvert privé pour deux véhicules." },
        ],
        price: "185 €",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKvuJa5sTkNgK9HCK1Dy0CKj5DFB4FdaPv8jmkl_qS-pwNswnU8OuHqW8h4_IgpUT0npLdkCMcBNC9yj6RKvRqEZpDdYT0oDOr4zF2E2iMYndFnaTWecAWvLsI-hu5cVAH9kBPLwUvXYx6svthVDLdFBLH2Ep8FKFzJ4HQ-1I16-YLLX-20nIeuN1g_hBjj3TR6zOtpSsi-DB5YhfEIQpmMm51Xfdz-lRUUwXmJSsh2mczsFrx-249Itjx9XuDn2WPNq7o6QnuYQYU", alt: "Terrasse en bois face à la forêt" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhoDgTZJyxf0dEmcP4LRYk9qpA8luWak3c7v63GKt0Uj4uc-X77xzbhM8suKFD_lRd7upZQKxMiEg7MNCDjy-fd3TUs1yQZ1_3fZvlcbqo7pYbaOXYjvwhBnkRyfmdp2BYmfmR9fUCLFj44XPSA39enPR07h18Hic4VRzPpJ3EDp7zUa4FQAZsMbVuKPhhCiGPQHBpXyLHK05WISOGpSx4EjDY_fjzqsE9G72yfW9fWV_mIbCcDT2IwWFUNbNluMSsxJt2fIIuBuT", alt: "Intérieur spacieux" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Terrasse panoramique" },
        ],
      },
    },
  },

  footer: {
    description:
      "Une collection exclusive de cabanes à Mar Azul. Conçues pour ceux qui cherchent le silence, l'ombre et un luxe dépouillé d'excès.",
    explore: "Explorer",
    exploreLinks: [
      { href: "#", label: "La Propriété" },
      { href: "#cabanas", label: "Résidences" },
      { href: "#experiencia", label: "Style de Vie" },
      { href: "#reservar", label: "Réservations" },
    ],
    contact: "Contact",
    copyright: "Acacias & Pinos. Collection Luxe.",
    privacy: "Confidentialité",
    terms: "Conditions",
  },
};
