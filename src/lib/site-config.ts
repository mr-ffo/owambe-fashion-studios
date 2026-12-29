import type { OutfitCategory } from "./types";

export const SITE_CONFIG = {
  name: "Owambe Fashion Studio",
  shortName: "Owambe",
  tagline: "Blezstiches Couture & Tailoring — Crafted in Ota, Shipped Worldwide",
  url: "https://owambe-fashion-studio.netlify.app",
  phone: "+234 808 619 7574",
  whatsappNumber: "2348086197574",
  priceRange: "From $50",
  address: {
    street: "Mole-Ayo, Ilu Awela, Toll Gate, 5 Alafia St",
    city: "Ota",
    state: "Ogun State",
    postalCode: "112264",
    country: "Nigeria",
    countryCode: "NG",
    full: "Mole-Ayo, Ilu Awela, Toll Gate, 5 Alafia St, Ota, Ogun State 112264, Nigeria",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.66263740559336!2d3.2398367796890217!3d6.696091419528093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b994445bc38d7%3A0x9161abd4543079f3!2sOwambe%20Fashion%20Studio!5e0!3m2!1sen!2sng!4v1731641773931!5m2!1sen!2sng",
  socials: {
    tiktok: "https://www.tiktok.com/@owambe_fashion_studio",
    instagram: "https://www.instagram.com/owambe_fashion_studio",
    facebook: "https://www.facebook.com/profile.php?id=61568202315383",
  },
  festiveSeason: {
    badge: "New Year 2027 Festive Edit",
    banner:
      "New Year 2027 Festive Slots Open — Express 5-Day Blezstiches Tailoring & Worldwide Shipping",
  },
} as const;

export const OUTFIT_CATEGORIES: OutfitCategory[] = [
  "Festive 2027",
  "Bridal & Wedding",
  "Aso Ebi & Party",
  "Office & Executive",
  "Casual Chic",
  "Ready-to-Wear",
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICES = [
  {
    number: "01",
    title: "Bridal & Wedding Couture",
    subtitle: "White, Traditional & Reception",
    description:
      "Sculpted bridal gowns, pearl-beaded French lace mermaid dresses, and coordinated bridesmaid ensembles tailored to move with grace on your unforgettable day.",
    priceNote: "From $180",
    image: "/images/hero-festive-gown.jpg",
    whatsappMsg:
      "Hello Owambe Fashion Studio, I would love to book a consultation for a Bridal / Wedding outfit.",
  },
  {
    number: "02",
    title: "Festive & Aso Ebi Owambe",
    subtitle: "New Year 2027 & Party Wear",
    description:
      "Show-stopping evening gowns, structured corsets, silk drapery, and statement celebration attire built to turn heads at every December gala and New Year party.",
    priceNote: "From $65",
    image: "/images/festive-emerald-silk.jpg",
    whatsappMsg:
      "Hello Owambe Fashion Studio, I want to sew a Festive / Aso Ebi outfit for an upcoming event.",
  },
  {
    number: "03",
    title: "Office & Executive Tailoring",
    subtitle: "Power Suits & Refined Everyday",
    description:
      "Razor-sharp blazers, tailored wide-leg trousers, and polished dresses crafted for confident comfort from boardroom presentations to dinner reservations.",
    priceNote: "From $50",
    image: "/images/office-tailored-set.jpg",
    whatsappMsg:
      "Hello Owambe Fashion Studio, I am interested in custom Office / Executive tailoring.",
  },
  {
    number: "04",
    title: "Precision Fit & Ready-to-Wear",
    subtitle: "In-Studio, Virtual & Express",
    description:
      "Skip the wait with curated ready-made pieces or send your measurements from anywhere in the world—backed by our signature fit accuracy promise.",
    priceNote: "Express 3–5 Days",
    image: "/images/atelier-craftsmanship.jpg",
    whatsappMsg:
      "Hello Owambe Fashion Studio, I would like to check available Ready-to-Wear pieces or book a fitting.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "I was amazed by the quality of the outfit I received for my wedding. The team at Owambe Fashion Studio went above and beyond to make sure every detail was perfect. I felt like royalty! I will definitely recommend them to my friends and family.",
    name: "Mrs. Adebayo Oluwabukumi",
    role: "Entrepreneur, Lagos",
    initials: "AO",
    avatar: "/images/testimony-adebayo.png",
    occasion: "Wedding Couture",
  },
  {
    quote:
      "From measurement scheduling to delivery, Owambe Fashion Studio was professional and efficient. The designs fit perfectly and were exactly what I wanted. I am thrilled with the service.",
    name: "Folarin Favour O.",
    role: "Full Stack Developer, Lagos",
    initials: "FF",
    avatar: "/images/testimony-folarin.jpg",
    occasion: "Custom Tailoring",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consult & Pick Style",
    text: "Share your occasion, inspiration photo, or choose straight from our Lookbook on WhatsApp.",
  },
  {
    step: "02",
    title: "Exact Measurements",
    text: "Visit our Ota studio, join a quick guided video call, or send your measurements from abroad.",
  },
  {
    step: "03",
    title: "Handcrafted Sewing",
    text: "Every seam, corset bone, and bead is carefully constructed for flawless drape and comfort.",
  },
  {
    step: "04",
    title: "Fitting & Delivery",
    text: "Local pickup in Ota/Lagos, nationwide dispatch, or tracked DHL shipping to the UK, US & Canada.",
  },
] as const;
