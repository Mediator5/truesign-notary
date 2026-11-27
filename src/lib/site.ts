/**
 * Central business configuration.
 * Edit the values below to update contact details, service areas, pricing
 * and copy across the entire website. Items marked PLACEHOLDER should be
 * replaced with verified business information before launch.
 */

export const site = {
  name: "TrueSign Notary",
  shortName: "TrueSign",
  tagline: "Mobile notary, at your door today.",
  description:
    "TrueSign Notary is a certified mobile notary serving the Atlanta metro area. Same-day appointments at your home, office, hospital or care facility, with background-checked, bonded and insured signing agents.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.domainname.com",
  email: "info@domainname.com",
  // PLACEHOLDER: replace with the real business line. 555-01xx numbers are reserved for fiction.
  phone: "(404) 555-0142",
  phoneHref: "tel:+14045550142",
  sms: "sms:+14045550142",
  // PLACEHOLDER: primary metro served
  region: "Atlanta Metro, Georgia",
  city: "Atlanta",
  state: "GA",
  hours: [
    { days: "Monday – Friday", time: "7:00 AM – 10:00 PM" },
    { days: "Saturday", time: "8:00 AM – 9:00 PM" },
    { days: "Sunday", time: "10:00 AM – 7:00 PM" },
  ],
  responseTime: "within 15 minutes",
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

// PLACEHOLDER figures for the concept site. Replace with verified numbers.
export const stats = [
  { value: 2400, suffix: "+", label: "Signings completed" },
  { value: 60, suffix: " min", label: "Typical arrival window" },
  { value: 16, suffix: "", label: "Cities served" },
  { value: 4.9, suffix: "/5", label: "Average client rating", decimals: 1 },
];

export const trustPoints = [
  "NNA Certified Signing Agents",
  "Background-checked",
  "$100K E&O Insured",
  "State-commissioned Notaries",
  "Same-day Appointments",
  "Evenings & Weekends",
  "Hospital & Jail Visits",
  "Title & Escrow Trusted",
];
