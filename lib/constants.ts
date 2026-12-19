// Single place for the site's contacts, links and structured content.
// All visible texts live in lib/translations.ts (EN + IT).
export const SITE_CONFIG = {
  propertyName: "Thevillamariapia.com",

  // Contacts and booking
  vikeyBookingUrl: "https://booking.vikey.it/?local_key=LG6GyaumFwJoIfdLVA0zGSBy00000000",
  phone: "+39 3924399950", // main
  phone2: "+39 346 961 9409", // secondary
  whatsapp: "+39 3924399950",
  email: "mariapiaeventi@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/T3TMC3XimM6T9saq6?g_st=it",

  // Real platform ratings (checked on the listings, Dec 2026). Update when they change.
  ratings: {
    google: {
      url: "https://share.google/H6PF6sPK8eVWz5JQl",
      score: 4.8,
      count: 44,
    },
    airbnb: {
      url: "https://www.airbnb.it/rooms/1315909022175138263",
      score: 4.86,
      count: 21,
      superhost: true,
      fiveStarShare: 86,
      categories: [
        { key: "ratingCleanliness", value: 5.0 },
        { key: "ratingAccuracy", value: 4.8 },
        { key: "ratingCheckIn", value: 4.9 },
        { key: "ratingCommunication", value: 4.9 },
        { key: "ratingLocation", value: 4.7 },
        { key: "ratingValue", value: 4.8 },
      ],
    },
    booking: {
      url: "https://www.booking.com/hotel/it/villa-maria-pia-aranova1.it.html",
      score: 8.6,
      count: 35,
      categories: [
        { key: "ratingStaff", value: 9.1 },
        { key: "ratingLocation", value: 9.0 },
        { key: "ratingCleanliness", value: 8.9 },
        { key: "ratingComfort", value: 8.8 },
        { key: "ratingFacilities", value: 8.5 },
        { key: "ratingValue", value: 8.0 },
      ],
    },
  },

  // Apartment facts (from the Airbnb listing)
  facts: { guests: 6, bedrooms: 2, beds: 5, bathrooms: 1 },

  // Gallery: `caption` is a key of lib/translations.ts; each photo also has a
  // lighter copy with the same name in /images/thumbs/ used for the grid
  galleryImages: [
    { caption: "galleryPool", src: "/images/pool.webp" },
    { caption: "galleryJacuzzi", src: "/images/jacuzzi.webp" },
    { caption: "galleryGarden", src: "/images/garden.webp" },
    { caption: "galleryPorch", src: "/images/porch.webp" },
    { caption: "galleryFootball", src: "/images/football.webp" },
    { caption: "galleryBedroom", src: "/images/bedroom.webp" },
    { caption: "galleryBedroomYellow", src: "/images/camera.webp" },
    { caption: "galleryPortico", src: "/images/portico.webp" },
    { caption: "galleryKitchen", src: "/images/kitchen.webp" },
    { caption: "galleryGazebo", src: "/images/gazebo.webp" },
    { caption: "galleryPoolEvent", src: "/images/piscina-evento.webp" },
    { caption: "galleryPalms", src: "/images/giardino-palme.webp" },
  ],

  // Amenities: keys of lib/translations.ts
  amenitiesInside: [
    "fullyEquippedKitchen",
    "airConditioning",
    "premiumLinens",
    "highSpeedWiFi",
    "smartTVStreaming",
    "washerDryer",
    "elegantFurnishings",
  ],
  amenitiesOutside: [
    "privateSwimmingPool",
    "heatedJacuzzi",
    "manicuredGardens",
    "footballField",
    "volleyballCourt",
    "shadedPorch",
    "privateParking",
    "outdoorDiningArea",
  ],

  // Navigation
  navItems: [
    { label: "Estate", href: "#estate" },
    { label: "Stay", href: "#stay" },
    { label: "Events", href: "#events" },
    { label: "Gallery", href: "#gallery" },
    { label: "Amenities", href: "#amenities" },
    { label: "Location", href: "#location" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Policies", href: "#policies" },
    { label: "Contact", href: "#contact" },
  ],
}
