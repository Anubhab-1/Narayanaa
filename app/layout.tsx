import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Fraunces,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Narayanaa Enterprise | Integrated Corporate Branding, Printing & Procurement Solutions",
    template: "%s | Narayanaa Enterprise",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "corporate branding Kolkata",
    "promotional merchandise West Bengal",
    "printing services Kolkata",
    "corporate procurement India",
    "event infrastructure Kolkata",
    "employee onboarding kits",
    "Narayanaa Enterprise",
  ],
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title:
      "Narayanaa Enterprise | Integrated Corporate Branding, Printing & Procurement Solutions",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Narayanaa Enterprise",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.legalName,
      legalName: site.legalName,
      url: site.url,
      email: site.email,
      telephone: site.phone,
      slogan: site.slogan,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rajpur, Sonarpur",
        addressLocality: "South 24 Parganas",
        addressRegion: "West Bengal",
        postalCode: "700149",
        addressCountry: "IN",
      },
      taxID: site.gstin,
      sameAs: [site.socials.facebook, site.socials.linkedin],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: site.phone,
          email: site.email,
          contactType: "sales",
          areaServed: ["IN-WB", "IN"],
          availableLanguage: ["English", "Hindi", "Bengali"],
        },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#localbusiness`,
      name: site.legalName,
      url: site.url,
      email: site.email,
      telephone: site.phone,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rajpur, Sonarpur",
        addressLocality: "South 24 Parganas",
        addressRegion: "West Bengal",
        postalCode: "700149",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "State", name: "West Bengal" },
        { "@type": "Country", name: "India" },
      ],
      parentOrganization: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${bricolage.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${fraunces.variable} ${syne.variable} ${mono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
