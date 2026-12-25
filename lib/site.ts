export const site = {
  name: "Narayanaa Enterprise",
  legalName: "Narayanaa Enterprise",
  descriptor: "Integrated Branding, Promotional Merchandise & Procurement Solutions",
  slogan: "Building Brands. Supporting Businesses. Delivering Solutions.",
  description:
    "Narayanaa Enterprise is a single-point B2B partner for corporate branding, promotional merchandise, commercial printing, procurement essentials and event infrastructure across West Bengal and India.",
  phone: "+91 9007963607",
  phoneHref: "tel:+919007963607",
  whatsapp: "https://wa.me/919007963607",
  email: "info.narayanaa@gmail.com",
  emailHref: "mailto:info.narayanaa@gmail.com",
  address: {
    line1: "Rajpur, Sonarpur",
    line2: "South 24 Parganas, West Bengal 700149",
    country: "India",
    full: "Rajpur, Sonarpur, South 24 Parganas, West Bengal 700149, India",
  },
  gstin: "19BIDPC1850J1ZE",
  socialHandle: "@narayanaaenterprise",
  socials: {
    facebook: "https://www.facebook.com/narayanaaenterprise",
    linkedin: "https://www.linkedin.com/company/narayanaaenterprise",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.narayanaaenterprise.com",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
];

export const secondaryNav = [
  { label: "About Us", href: "/about" },
  { label: "Why Narayanaa", href: "/why-us" },
];

export const serviceOptions = [
  "Branding & Promotional Merchandise",
  "Printing & Visual Communication",
  "Procurement & Business Essentials",
  "Event Infrastructure Support",
  "Integrated Multi-Service Support",
];

export const urgencyOptions = [
  "Urgent — under 7 days",
  "Standard — 2 to 3 weeks",
  "Planned / Recurring",
];

export const budgetOptions = [
  "Under ₹25,000",
  "₹25,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Custom Contract",
];
