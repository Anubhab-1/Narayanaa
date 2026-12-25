export type SolutionOffering = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Solution = {
  slug: string;
  name: string;
  shortName: string;
  navLabel: string;
  eyebrow: string;
  subtitle: string;
  quote: string;
  summary: string;
  personas: string[];
  offeringsTitle: string;
  offerings: SolutionOffering[];
  workflowTitle: string;
  workflow: { title: string; description: string }[];
  ctaLabel: string;
  ctaHref: string;
  filterTag: "Branding" | "Printing" | "Procurement" | "Events";
  visual: "branding" | "printing" | "procurement" | "events";
  metaTitle: string;
  metaDescription: string;
};

export const solutions: Solution[] = [
  {
    slug: "branding-merchandise",
    name: "Branding & Promotional Merchandise",
    shortName: "Branding & Merchandise",
    navLabel: "Branding & Merchandise",
    eyebrow: "Brand Visibility",
    subtitle: "Elevating brand presence through purposeful, high-utility merchandise.",
    quote:
      "Great brands are not just seen, they are experienced. We help you create lasting impressions with every detail.",
    summary:
      "From premium employee onboarding kits to executive corporate gifting, we turn your brand identity into products people keep, use and remember.",
    personas: [
      "Chief People Officers",
      "HR & Talent Acquisition Heads",
      "Corporate Marketing Directors",
      "Event Coordinators",
    ],
    offeringsTitle: "Core Offerings",
    offerings: [
      {
        title: "Employee Welcome Kits",
        description:
          "Custom-packaged curated sets with corporate stationery, wearables and hardware.",
        image: "/images/hero-showcase.jpg",
        imageAlt:
          "Curated employee welcome kit box with notebook, matte insulated bottle, pen, and woven lanyard",
      },
      {
        title: "Corporate Drinkware",
        description:
          "Vacuum-insulated thermoses, coffee tumblers and stainless bottles with laser etching.",
        image: "/images/products/drinkware.jpg",
        imageAlt: "Minimalist insulated stainless metal bottle with matte black cap",
      },
      {
        title: "Premium Lanyards & ID Solutions",
        description:
          "Durable lanyards, satin ribbons, RFID cards and customised holders.",
        image: "/images/products/lanyards-id.jpg",
        imageAlt: "Row of black conference lanyards fitted with clear ID badge holders",
      },
      {
        title: "Executive Stationery",
        description:
          "Branded notebooks, planners, executive pens and structured folders.",
        image: "/images/products/executive-stationery.jpg",
        imageAlt: "Neutral hardcover notebooks and sleek executive pens arranged flat",
      },
      {
        title: "Promotional Merchandise",
        description:
          "Apparel, caps, custom bags, tech novelties and corporate giveaways.",
        image: "/images/products/promo-merchandise.jpg",
        imageAlt: "Minimalist blank cotton canvas tote bag ready for custom branding",
      },
      {
        title: "Customised Branding Solutions",
        description:
          "End-to-end bespoke merchandise lines built to strict corporate identity guidelines and Pantone specs.",
        image: "/images/products/custom-apparel.jpg",
        imageAlt: "Neatly folded charcoal, grey, and sand neutral branded apparel stack",
      },
    ],
    workflowTitle: "Identity to Impact Process",
    workflow: [
      {
        title: "Identity",
        description: "Define who you are and establish your visual standards.",
      },
      {
        title: "Visibility",
        description:
          "Get noticed consistently across physical and client touchpoints.",
      },
      {
        title: "Engagement",
        description:
          "Connect authentically with employees, clients and partners.",
      },
      {
        title: "Brand Recall",
        description:
          "Build long-term memory through durable, premium products.",
      },
    ],
    ctaLabel: "Request Sample Kit Info",
    ctaHref: "/contact?service=Branding%20%26%20Promotional%20Merchandise",
    filterTag: "Branding",
    visual: "branding",
    metaTitle: "Branding & Promotional Merchandise Solutions",
    metaDescription:
      "Employee welcome kits, corporate drinkware, premium lanyards, executive stationery and customised merchandise for enterprises in Kolkata, West Bengal and across India.",
  },
  {
    slug: "printing-visuals",
    name: "Printing & Visual Communication",
    shortName: "Printing & Visuals",
    navLabel: "Printing & Visuals",
    eyebrow: "Printing & Branding",
    subtitle: "Transforming ideas into visible brand experiences.",
    quote: "A strong message deserves a powerful presence. We print. You impress.",
    summary:
      "Large-format flex, precision vinyl, mounted displays and corporate signage that make your brand impossible to miss.",
    personas: [
      "Facility Managers",
      "Corporate Communications Leads",
      "Brand & Retail Marketing Managers",
      "Site Administrators",
    ],
    offeringsTitle: "Core Print Solutions",
    offerings: [
      {
        title: "Flex Printing",
        description:
          "High-resolution flex prints engineered for hoardings, outdoor advertising and large-format backdrops.",
        image: "/images/products/flex-printing.jpg",
        imageAlt: "Commercial high-speed printing press feeding calibrated printed sheets",
      },
      {
        title: "Vinyl Graphics",
        description:
          "Precision vinyl films for glass wall frosting, vehicle wraps, wall murals and retail branding.",
        image: "/images/products/vinyl-graphics.jpg",
        imageAlt: "Modern glass-walled corporate meeting room suited for vinyl graphics and frosting",
      },
      {
        title: "Mounted Displays",
        description:
          "Sturdy presentations using sunboard, foam board, ACP (Aluminium Composite Panels) and acrylic sheets.",
        image: "/images/products/mounted-displays.jpg",
        imageAlt: "Trio of minimalist framed mounted display boards on a clean office wall",
      },
      {
        title: "Roll-Up Standees",
        description:
          "Portable, quick-setup aluminium retractable banner stands for internal communications and expos.",
        image: "/images/products/rollup-standees.jpg",
        imageAlt: "Clean minimalist exhibition display stand with reception counter and backdrop",
      },
      {
        title: "Corporate Signage",
        description:
          "Architectural wayfinding, executive wall signs, compliance displays and safety signage.",
        image: "/images/printing-visuals.jpg",
        imageAlt: "Corporate lobby featuring architectural wall wayfinding signage and standee",
      },
      {
        title: "Event Branding Materials",
        description:
          "Custom step-and-repeat backdrops, perimeter branding and branded collateral sets.",
        image: "/images/products/event-branding-print.jpg",
        imageAlt: "Open printed matte brochure collateral ready for corporate event branding",
      },
    ],
    workflowTitle: "Three-Step Print Workflow",
    workflow: [
      {
        title: "Concept",
        description:
          "Understand your marketing objectives, dimensions and material requirements.",
      },
      {
        title: "Production",
        description:
          "High-fidelity printing using calibrated machinery and durable substrates.",
      },
      {
        title: "Visibility",
        description:
          "Deliver impactful displays that command attention and resist wear.",
      },
    ],
    ctaLabel: "Request a Proof",
    ctaHref: "/contact?service=Printing%20%26%20Visual%20Communication",
    filterTag: "Printing",
    visual: "printing",
    metaTitle: "Printing & Visual Communication Solutions",
    metaDescription:
      "Flex printing, vinyl graphics, mounted displays, roll-up standees, corporate signage and event branding materials from Narayanaa Enterprise.",
  },
  {
    slug: "procurement-essentials",
    name: "Procurement & Business Essentials",
    shortName: "Procurement & Essentials",
    navLabel: "Procurement & Essentials",
    eyebrow: "Procurement & Supply",
    subtitle:
      "Your operations. Our priority. Reliable supplies. Consistent quality. Delivered on time.",
    quote:
      "Behind every smooth operation is the right supply partner. We source it. We supply it. You focus on growth.",
    summary:
      "Structured procurement and scheduled replenishment for office, IT, industrial, housekeeping, safety and packaging essentials.",
    personas: [
      "Procurement Heads",
      "Chief Administrative Officers",
      "Plant & Facility Operations Managers",
      "Office Managers",
    ],
    offeringsTitle: "Typical Inventory & Deliverables",
    offerings: [
      {
        title: "Office Supplies",
        description:
          "Copier paper (A4/A3), files, desk organisers, desktop stationery and packaging tapes.",
        image: "/images/products/office-supplies.jpg",
        imageAlt: "Minimalist desk stationery including pencils, copper binder clips, and paper pads",
      },
      {
        title: "IT & Electronics Essentials",
        description:
          "Desktop peripherals, cables, network essentials, printers and office gadgets.",
        image: "/images/products/it-essentials.jpg",
        imageAlt: "Wireless keyboard, mouse, tablet stylus, and clean office desk peripherals",
      },
      {
        title: "Industrial & Hardware Supplies",
        description:
          "Maintenance tools, electrical consumables, minor repair hardware and utility gear.",
        image: "/images/products/industrial-hardware.jpg",
        imageAlt: "Organised maintenance hand tools and hardware mounted on a dark workshop wall",
      },
      {
        title: "Housekeeping & Cleaning Materials",
        description:
          "Disinfectants, industrial tissue rolls, trash liners, dispensers and sanitising supplies.",
        image: "/images/products/housekeeping-supplies.jpg",
        imageAlt: "Refillable metallic cleaning spray bottles, brush, and cloth on stone surface",
      },
      {
        title: "Safety & Protective Gear",
        description:
          "Safety helmets, high-visibility vests, protective gloves and industrial eyewear.",
        image: "/images/products/safety-ppe.jpg",
        imageAlt: "Row of yellow industrial safety helmets ready for site deployment",
      },
      {
        title: "Packaging & Pantry Supplies",
        description:
          "Dispatch boxes, protective wraps, pantry consumables and meeting refreshments.",
        image: "/images/products/packaging-pantry.jpg",
        imageAlt: "Grid of corrugated kraft cardboard dispatch boxes ready for packing",
      },
    ],
    workflowTitle: "Operational Execution Loop",
    workflow: [
      {
        title: "Understand Your Need",
        description: "Requirements gathering and specification sign-off.",
      },
      {
        title: "Source The Best",
        description: "Vendor selection across audited supply networks.",
      },
      {
        title: "Check Quality",
        description: "Physical inspection of materials against standards.",
      },
      {
        title: "Delivery On Time",
        description:
          "Coordinated logistics directly to client sites or branches.",
      },
      {
        title: "Support Beyond Delivery",
        description:
          "Continuous supply management and replenishment schedules.",
      },
    ],
    ctaLabel: "Submit a Bulk Requirement",
    ctaHref: "/contact?service=Procurement%20%26%20Business%20Essentials",
    filterTag: "Procurement",
    visual: "procurement",
    metaTitle: "Procurement & Business Essentials",
    metaDescription:
      "Office supplies, IT peripherals, industrial hardware, housekeeping materials, safety PPE and pantry supplies with scheduled replenishment for enterprises.",
  },
  {
    slug: "event-infrastructure",
    name: "Event Infrastructure & Branding Support",
    shortName: "Event Infrastructure",
    navLabel: "Event Infrastructure",
    eyebrow: "Events & Exhibitions",
    subtitle: "Creating event-ready environments with confidence.",
    quote:
      "Every successful event begins with the right infrastructure. From event branding to on-ground execution support, we cover every detail.",
    summary:
      "Registration setups, backdrops, stanchions, canopies and directional signage — produced, delivered and set up on site.",
    personas: [
      "Corporate Event Planners",
      "Academic Institution Deans",
      "Industrial Expo Coordinators",
      "HR Recruitment Leads",
    ],
    offeringsTitle: "Event Infrastructure Capabilities",
    offerings: [
      {
        title: "Registration Setup",
        description:
          "Professional desks, structural entrance arches, check-in backdrop systems and printed collateral counters.",
        image: "/images/event-infrastructure.jpg",
        imageAlt: "Curved modern event registration desk with seamless media backdrop and queue stanchions",
      },
      {
        title: "Event Branding Materials",
        description:
          "Standees, hanging banners, structural pillar wraps and stage podium wraps.",
        image: "/images/products/event-banners.jpg",
        imageAlt: "Curved slate blue and warm orange hanging banners inside a modern exhibition hall",
      },
      {
        title: "Backdrops & Displays",
        description:
          "Seamless self-standing media walls, stage backings and photo booth backdrops.",
        image: "/images/products/backdrops-displays.jpg",
        imageAlt: "Wide modern conference hall with white stage backdrop and overhead lighting truss",
      },
      {
        title: "Queue Management Systems",
        description:
          "Chrome and matte stanchions, retractable velvet or nylon belts and crowd control arrays.",
        image: "/images/products/queue-stanchions.jpg",
        imageAlt: "Chrome crowd-control stanchion posts with braided black ropes against a lit wall",
      },
      {
        title: "Canopies & Structures",
        description:
          "Weather-resistant promotional gazebos, event tents and outdoor shade structures.",
        image: "/images/products/canopies-structures.jpg",
        imageAlt: "Outdoor row of white event canopy tents and pavilions",
      },
      {
        title: "Directional Signage",
        description:
          "Arrow boards, schedule directories, hall navigators and regulatory floor markers.",
        image: "/images/products/directional-signage.jpg",
        imageAlt: "Architectural matte black directional wayfinding arrows mounted on warm oak cladding",
      },
    ],
    workflowTitle: "Lifecycle Progression",
    workflow: [
      { title: "Planning", description: "Site walk-through and specification freeze." },
      { title: "Branding", description: "Artwork, proofs and material selection." },
      { title: "Setup", description: "Fabrication, delivery and on-site installation." },
      { title: "Support", description: "On-ground coordination during the event." },
      { title: "Experience", description: "Smooth dismantle and post-event wrap-up." },
    ],
    ctaLabel: "Plan Your Event Infrastructure",
    ctaHref: "/contact?service=Event%20Infrastructure%20Support",
    filterTag: "Events",
    visual: "events",
    metaTitle: "Event Infrastructure & Branding Support",
    metaDescription:
      "Registration setups, event backdrops, queue stanchions, canopies, directional signage and on-ground event execution support for corporate, academic and expo events.",
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}
