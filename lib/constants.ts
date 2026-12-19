export const SITE_CONFIG = {
  // Property
  propertyName: "Thevillamariapia.com",

  // Contact Information - EDIT THESE
  vikeyBookingUrl: "https://booking.vikey.it/?local_key=LG6GyaumFwJoIfdLVA0zGSBy00000000",
  phone2: "+39 346 961 9409",
  phone: "+39 3924399950",
  whatsapp: "+39 3924399950",
  email: "mariapiaeventi@gmail.com",

  // Real platform ratings (checked on the listings, Dec 2026). Update when they change.
  ratings: {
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

  // Hero
  heroHeadline: "A private estate for unforgettable stays and elegant events.",
  heroSubheadline: "Two-level central apartment, pool & private jacuzzi, expansive gardens with sport areas.",

  // Stays Section
  staysTitle: "Stays",
  staysDescription:
    "Immerse yourself in the timeless elegance of Villa Maria Pia. Our exclusive estate offers complete privacy and luxury amenities for an unforgettable retreat. Every detail has been curated to ensure your stay exceeds expectations.",
  staysNote: "Access details and check-in instructions are sent after booking confirmation.",
  staysHighlights: [
    { title: "Pool & Private Jacuzzi", description: "Crystal-clear waters for relaxation" },
    { title: "Two-Level Apartment", description: "Spacious central living quarters" },
    { title: "Balcony & Shaded Porch", description: "Panoramic views and outdoor living" },
    { title: "Football & Volleyball", description: "Professional sport facilities" },
    { title: "Privacy & Exclusivity", description: "You will be the only guests" },
  ],

  // Events Section
  eventsTitle: "Events",
  eventsDescription:
    "Transform your special occasion into an extraordinary experience. Villa Maria Pia's expansive grounds and elegant spaces provide the perfect canvas for weddings, private celebrations, corporate retreats, and intimate gatherings. Our dedicated team ensures every detail reflects your vision.",
  eventsEventTypes: ["Weddings", "Private Celebrations", "Corporate Retreats", "Daytime Gatherings"],
  eventsResponseTime: "Response within 24–48 hours",

  // Gallery
  galleryTitle: "Gallery",
  galleryImages: [
    { caption: "Pool", src: "/images/pool.jpg" },
    { caption: "Private Jacuzzi", src: "/images/jacuzzi.jpg" },
    { caption: "Garden", src: "/images/garden.jpg" },
    { caption: "Porch", src: "/images/porch.jpg" },
    { caption: "Football Field", src: "/images/football.jpg" },
    { caption: "Bedroom", src: "/images/bedroom.jpg" },
    { caption: "Bedroom Yellow", src: "/images/camera.jpg" },
    { caption: "Portico", src: "/images/portico.jpg" },
    { caption: "Kitchen", src: "/images/kitchen.png" },
    { caption: "Gazebo", src: "/images/gazebo.jpg" },
    { caption: "Pool Event", src: "/images/piscina-evento.jpg" },
    { caption: "Garden with Palms", src: "/images/giardino-palme.jpg" },
  ],

  // Amenities
  amenitiesTitle: "Amenities",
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

  // Location
  locationTitle: "Location",
  locationDescription:
    "Nestled in a serene countryside setting, Villa Maria Pia offers the perfect balance of privacy and accessibility. The estate is conveniently located near local attractions, restaurants, and charming villages while maintaining complete seclusion.",
  locationNote: "Exact address provided after booking confirmation.",

  // Reviews
  reviewsTitle: "Guest Reviews",
  reviewsSubtitle: "(Examples)",
  reviews: [
    {
      name: "Marco R.",
      text: "An absolutely stunning property. The attention to detail was remarkable, and the grounds exceeded our expectations.",
      rating: 5,
    },
    {
      name: "Sophie L.",
      text: "We hosted our anniversary here and it was pure magic. The pool area at sunset is unforgettable.",
      rating: 5,
    },
    {
      name: "Filippo M.",
      text: "Perfect for a family retreat. The kids loved the sports facilities while we relaxed by the jacuzzi.",
      rating: 5,
    },
    {
      name: "Catherine M.",
      text: "Elegance meets comfort. Every corner of this villa feels carefully curated.",
      rating: 5,
    },
  ],

  // FAQ
  faqTitle: "Frequently Asked Questions",
  faqs: [
    {
      question: "What are the check-in and check-out times?",
      answer:
        "Check-in is from 3:00 PM and check-out is by 11:00 AM. Early check-in or late check-out may be arranged upon request, subject to availability.",
    },
    {
      question: "How do I receive access details?",
      answer:
        "Complete access details, including the exact address and entry instructions, are provided via email after your booking is confirmed.",
    },
    {
      question: "How do I inquire about hosting an event?",
      answer:
        "For event inquiries, please contact us directly via phone or email, or use the inquiry form in our Events section. We'll respond within 24–48 hours to discuss your requirements.",
    },
    {
      question: "What is the cancellation policy?",
      answer:
        "Our cancellation policy is detailed at the time of booking. Generally, cancellations made 14 days or more before arrival receive a full refund. Please refer to your booking confirmation for specific terms.",
    },
    {
      question: "Is parking available?",
      answer: "Yes, complimentary private parking is available on the estate grounds for all guests.",
    },
    {
      question: "Are there any house rules?",
      answer:
        "We ask guests to respect quiet hours after 10 PM, refrain from smoking indoors, and treat the property with care. Full house rules are provided upon booking confirmation.",
    },
  ],

  // Policies
  policiesTitle: "Policies",
  policies: [
    "No smoking inside the property",
    "No parties or events without prior arrangement",
    "Quiet hours: 11:00 PM – 8:00 AM",
    "Maximum occupancy must be respected",
    "Guests are responsible for any damages",
    "Access details are provided after booking confirmation",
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
