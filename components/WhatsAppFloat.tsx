"use client";

import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const DEFAULT_MESSAGE =
  "Hi Narayanaa Enterprise, I'd like to request a quote for branding, printing, procurement, or event support.";

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const isContact = pathname === "/contact";
  const href = `${site.whatsapp}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Narayanaa Enterprise on WhatsApp (${site.phone})`}
      className={`group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#1F9E50] p-3 text-white shadow-[0_14px_34px_-12px_rgba(18,140,70,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#198543] hover:shadow-[0_18px_40px_-12px_rgba(18,140,70,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F9E50] sm:px-4 sm:py-3 ${
        isContact ? "sm:bottom-6 sm:right-6" : ""
      }`}
    >
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.14.15-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <span
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#1F9E50] bg-[#B8F5CE]"
          aria-hidden="true"
        />
      </span>
      <span className="hidden pr-0.5 text-sm font-bold leading-none tracking-tight sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
