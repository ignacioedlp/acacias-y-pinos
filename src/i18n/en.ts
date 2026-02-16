/**
 * en.ts - English translations
 *
 * This file must follow the exact same structure as es.ts.
 * Each key corresponds to a section/component on the site.
 */
import type { es } from "./es";

// We type this as the same shape as the Spanish file
// This ensures we don't miss any translation keys
export const en: typeof es = {
  siteTitle: "Acacias & Pinos | Luxury Cabins in Mar Azul",

  nav: {
    home: "Home",
    cabins: "The Cabins",
    experience: "Experience",
    location: "Location",
    book: "Book Now",
    brandSubtitle: "Luxury Cabins",
  },

  hero: {
    badge: "Mar Azul, Argentina",
    titleLine1: "Nights of",
    titleLine2: "Silence & Luxury",
    description:
      "An intimate retreat where architecture blends with the darkness of the forest. Discover the elegance of simplicity.",
    scrollText: "Discover",
    imageAlt: "Wooden cabins nestled in a misty pine forest",
  },

  booking: {
    arrival: "Check-in",
    departure: "Check-out",
    guests: "Guests",
    guestOptions: ["2 Adults", "4 Adults", "6 Adults"],
    search: "Search",
    datePlaceholder: "Select date",
  },

  experience: {
    label: "The Experience",
    titleLine1: "Where time",
    titleLine2: "stands still.",
    description:
      "Mar Azul is a state of mind. Our residences were sculpted respecting the original topography, blending into the shadows and lights of the night landscape.",
    stat: "400m",
    statDescription:
      "The perfect distance to hear the sea from the tranquility of the forest.",
    immersionLine1: "Total",
    immersionLine2: "Immersion",
    imageAlt1: "Close up of pine cones on the forest floor",
    imageAlt2: "Sunlight filtering through dense pine trees",
    amenities: [
      {
        icon: "wifi",
        title: "Premium Connectivity",
        description:
          "High-speed Starlink for those who need to stay connected.",
      },
      {
        icon: "fireplace",
        title: "Wood Fireplace",
        description:
          "The heart of the cabin, perfect for wine and reading nights.",
      },
    ],
    viewResidences: "View Residences",
  },

  cabins: {
    label: "Our Spaces",
    title: "Choose your retreat",
    description:
      "Architecture that respects silence. Spaces designed for intimacy, with noble materials and premium details.",
    premiumBadge: "Premium Choice",
    viewDetails: "View Details",
    items: [
      {
        name: "Acacia",
        subtitle: "Romantic Suite",
        description:
          "Luxury studio with integrated double jacuzzi and floor-to-ceiling windows that invite the forest in.",
        imageAlt: "Exterior of a rustic modern cabin with large windows",
        features: [
          { icon: "bed", text: "King" },
          { icon: "hot_tub", text: "Jacuzzi" },
        ],
        capacity: "2 Guests",
        isPremium: false,
      },
      {
        name: "Pino",
        subtitle: "Family & Friends",
        description:
          "Two floors of pure comfort. Complete gourmet kitchen, expanded living room and a central wood fireplace.",
        imageAlt: "Cozy interior with living room and fireplace",
        features: [
          { icon: "meeting_room", text: "2 Rooms" },
          { icon: "deck", text: "XL Deck" },
        ],
        capacity: "4-5 Guests",
        isPremium: true,
      },
      {
        name: "Ciprés",
        subtitle: "Grand Residence",
        description:
          "Our crown jewel. Absolute privacy among the treetops with a panoramic terrace.",
        imageAlt: "Wooden deck with chairs overlooking forest",
        features: [
          { icon: "king_bed", text: "3 Rooms" },
          { icon: "outdoor_grill", text: "BBQ Grill" },
        ],
        capacity: "6 Guests",
        isPremium: false,
      },
    ],
  },

  location: {
    label: "Privileged Location",
    title: "The forest is your garden",
    description:
      "Street 41 & Mar del Plata. A strategic enclave: far enough for silence, close enough to walk to the beach (400m).",
    mapAlt: "Map location showing Mar Azul",
    transport: [
      {
        icon: "directions_car",
        title: "By Car",
        description:
          "Direct access via Route 11 Km 423. Private covered parking included.",
      },
      {
        icon: "flight",
        title: "From the Airport",
        description:
          "We coordinate private transfers from Villa Gesell or Mar del Plata.",
      },
    ],
    openMaps: "Open in Google Maps",
  },

  cta: {
    title: "Book your Pause.",
    description:
      "Availability is limited. Secure your stay in paradise with preferential rates for direct bookings.",
    bookButton: "Book Your Stay",
    whatsappButton: "Concierge 24/7",
    bgAlt: "Pine forest texture background",
  },

  cabinDetail: {
    backToHome: "Back to home",
    enlargeImage: "Enlarge image",
    closeImage: "Close",
    features: "Features",
    gallery: "Gallery",
    amenitiesTitle: "Included Amenities",
    bookThisCabin: "Book this cabin",
    otherCabins: "Other cabins",
    viewCabin: "View cabin",
    priceFrom: "From",
    perNight: "/ night",
    cabins: {
      acacia: {
        heroTitle: "Acacia Cabin",
        heroSubtitle: "Romantic Suite for Two",
        longDescription:
          "An intimate retreat designed for couples seeking to disconnect from the world. The Acacia Cabin combines the warmth of wood with a minimalist design that maximizes natural light through floor-to-ceiling windows. The integrated double jacuzzi in the main space turns every evening into a unique experience, with direct views of the pine forest.",
        highlights: [
          { icon: "bed", title: "King Size Bed", description: "Premium mattress with 600-thread-count Egyptian cotton linens." },
          { icon: "hot_tub", title: "Double Jacuzzi", description: "Integrated jacuzzi with panoramic views of the forest." },
          { icon: "kitchen", title: "Gourmet Kitchenette", description: "Equipped with Nespresso machine, minibar and premium utensils." },
          { icon: "wifi", title: "Starlink WiFi", description: "High-speed internet to stay connected if you choose." },
          { icon: "ac_unit", title: "Climate Control", description: "AC heating/cooling and radiant floor heating." },
          { icon: "speaker", title: "Bluetooth Audio", description: "Marshall speaker to set the mood with your favorite music." },
        ],
        price: "USD 95",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Acacia cabin exterior" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwPj4JlIlonLikCeFaDR6tNiXJukeFH1_DJV8S8LQSEU0F-Rm9JJfKTvPPs2g994zUWhVTDYyU_3g43TFmWMBwVV7YiDUEE_cGhdHGq-KoG28DZ7Lhs_kzmJOH-eX7AtRsokZY_sRT1029a5MJyNcTAJmKjn4_fvN0-cx8DM8ceN8PiiA93mEbyJvblLAQZ1dEt0coSQs_7HNSPg3E0CwnZYTyChJsS0L0xQKxAGsOBm38rVCkYHBXGsOngVdOZNvoOaShWqnVQoZo", alt: "Interior details" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0ofIn-r7mBBGAJq5bNLZza-iJtpeBjlIz6zqYrm15ms3T5Ip9nWeMafmkRJYIXs_uwcrbEspRAkcNY4RorY78QxTKLvlewtZtFpURoj7nQ1oEoeBuQHd87-kbnuFllLICj_DeDPU0X5-TjC-LR7WjK0SiGW877Ffk3q0IdB5uEFHHEgmzcJe8uGlvDw6bdUwz5P-FWKurO9ZeSwuZwOVf_1PAKlEMfQnxBKmFQydxwQ-l1fuHrptaCmOsGTu7ZlAqp3U0c0dLI-E1", alt: "Forest view from the cabin" },
        ],
      },
      pino: {
        heroTitle: "Pino Cabin",
        heroSubtitle: "The Perfect Space for Family & Friends",
        longDescription:
          "The Pino Cabin is our proposal for those who want to share the forest experience without giving up comfort. Spread across two floors, it offers an expanded living room with a central wood fireplace that becomes the heart of family gatherings. The complete gourmet kitchen and XL deck with pine forest views make every stay an unforgettable event.",
        highlights: [
          { icon: "meeting_room", title: "2 Bedrooms", description: "A master suite and a double room, both with premium linens." },
          { icon: "deck", title: "Private XL Deck", description: "40m² wooden terrace with table, armchairs and a hammock." },
          { icon: "fireplace", title: "Wood Fireplace", description: "Double-sided central fireplace visible from the living and dining room." },
          { icon: "kitchen", title: "Gourmet Kitchen", description: "Fully equipped with oven, stove, fridge and premium tableware." },
          { icon: "wifi", title: "Starlink WiFi", description: "High-speed internet throughout the cabin and deck." },
          { icon: "local_laundry_service", title: "Laundry", description: "Washing machine and drying rack for extended stays." },
        ],
        price: "USD 135",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhoDgTZJyxf0dEmcP4LRYk9qpA8luWak3c7v63GKt0Uj4uc-X77xzbhM8suKFD_lRd7upZQKxMiEg7MNCDjy-fd3TUs1yQZ1_3fZvlcbqo7pYbaOXYjvwhBnkRyfmdp2BYmfmR9fUCLFj44XPSA39enPR07h18Hic4VRzPpJ3EDp7zUa4FQAZsMbVuKPhhCiGPQHBpXyLHK05WISOGpSx4EjDY_fjzqsE9G72yfW9fWV_mIbCcDT2IwWFUNbNluMSsxJt2fIIuBuT", alt: "Pino cabin interior" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Surrounded by pines" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKvuJa5sTkNgK9HCK1Dy0CKj5DFB4FdaPv8jmkl_qS-pwNswnU8OuHqW8h4_IgpUT0npLdkCMcBNC9yj6RKvRqEZpDdYT0oDOr4zF2E2iMYndFnaTWecAWvLsI-hu5cVAH9kBPLwUvXYx6svthVDLdFBLH2Ep8FKFzJ4HQ-1I16-YLLX-20nIeuN1g_hBjj3TR6zOtpSsi-DB5YhfEIQpmMm51Xfdz-lRUUwXmJSsh2mczsFrx-249Itjx9XuDn2WPNq7o6QnuYQYU", alt: "Panoramic deck view" },
        ],
      },
      cipres: {
        heroTitle: "Ciprés Cabin",
        heroSubtitle: "The Grand Residence Among the Treetops",
        longDescription:
          "Our architectural gem. The Ciprés Cabin rises among the treetops offering a unique perspective of the forest. With three spacious bedrooms, a panoramic terrace that embraces the sky and a BBQ grill for the rituals of Argentine asado, it is the ideal space for families or groups of friends seeking absolute privacy without sacrificing comfort.",
        highlights: [
          { icon: "king_bed", title: "3 Bedrooms", description: "Master suite with walk-in closet, two double rooms with private bathrooms." },
          { icon: "outdoor_grill", title: "Premium BBQ", description: "Brick grill with countertop and integrated sink, covered area." },
          { icon: "balcony", title: "Panoramic Terrace", description: "Elevated terrace with 270° views of the forest and the sea on the horizon." },
          { icon: "fireplace", title: "Wood Fireplace", description: "Natural stone fireplace that heats the entire main floor." },
          { icon: "wifi", title: "Starlink WiFi", description: "Premium connectivity in all rooms and outdoor spaces." },
          { icon: "local_parking", title: "Parking", description: "Private covered garage for two vehicles." },
        ],
        price: "USD 185",
        galleryImages: [
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKvuJa5sTkNgK9HCK1Dy0CKj5DFB4FdaPv8jmkl_qS-pwNswnU8OuHqW8h4_IgpUT0npLdkCMcBNC9yj6RKvRqEZpDdYT0oDOr4zF2E2iMYndFnaTWecAWvLsI-hu5cVAH9kBPLwUvXYx6svthVDLdFBLH2Ep8FKFzJ4HQ-1I16-YLLX-20nIeuN1g_hBjj3TR6zOtpSsi-DB5YhfEIQpmMm51Xfdz-lRUUwXmJSsh2mczsFrx-249Itjx9XuDn2WPNq7o6QnuYQYU", alt: "Wooden deck overlooking forest" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQhoDgTZJyxf0dEmcP4LRYk9qpA8luWak3c7v63GKt0Uj4uc-X77xzbhM8suKFD_lRd7upZQKxMiEg7MNCDjy-fd3TUs1yQZ1_3fZvlcbqo7pYbaOXYjvwhBnkRyfmdp2BYmfmR9fUCLFj44XPSA39enPR07h18Hic4VRzPpJ3EDp7zUa4FQAZsMbVuKPhhCiGPQHBpXyLHK05WISOGpSx4EjDY_fjzqsE9G72yfW9fWV_mIbCcDT2IwWFUNbNluMSsxJt2fIIuBuT", alt: "Spacious interior" },
          { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcfMyj7vCkx66TNzr6ZyUlD6QWLKO8lsTdvhVngmK4jJhptcxxII6vjN6dh8CpIVdyh9eykIgwdus2IEf5GRAZalwvaDocaBP5sMykvRfYfk2DOKcV3fL9J7WJxn94sVewOgxPfBsPrlvLNMdmvQdaAD4VKlVfjyLwb6x42P2rSXXcpN9DrM7M8hAlbIb0w2f8jw1JSFvL_cdljU_N4IDapL5-dqv4E7xywD9VRSwwrFQ4de8F5Mv_QpwG22B-4rBcI0GhAB_ichZU", alt: "Panoramic terrace" },
        ],
      },
    },
  },

  footer: {
    description:
      "An exclusive collection of cabins in Mar Azul. Designed for those seeking silence, shade and luxury stripped of excess.",
    explore: "Explore",
    exploreLinks: [
      { href: "#", label: "The Property" },
      { href: "#cabanas", label: "Residences" },
      { href: "#experiencia", label: "Lifestyle" },
      { href: "#reservar", label: "Bookings" },
    ],
    contact: "Contact",
    copyright: "Acacias & Pinos. Luxury Collection.",
    privacy: "Privacy",
    terms: "Terms",
  },
};
