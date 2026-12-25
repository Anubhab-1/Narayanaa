"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarRange,
  ClipboardList,
  Package,
  Printer,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { site } from "@/lib/site";

const slides = [
  {
    key: "branding",
    label: "Branding & Merchandise",
    short: "Branding",
    href: "/solutions/branding-merchandise",
    image: "/images/branding-merchandise.jpg",
    alt: "Custom corporate onboarding merchandise kit, drinkware, planner, and lanyard",
    eyebrow: "01 · Branding & Merchandise",
    headline: "Welcome kits & corporate gifting",
    tag: "Fast-track kitting",
    icon: Package,
  },
  {
    key: "printing",
    label: "Printing & Visuals",
    short: "Printing",
    href: "/solutions/printing-visuals",
    image: "/images/printing-visuals.jpg",
    alt: "Contemporary office lobby with architectural signage, frosted vinyl, and roll-up standee",
    eyebrow: "02 · Printing & Visuals",
    headline: "Signage, vinyl & large-format print",
    tag: "Colour-calibrated",
    icon: Printer,
  },
  {
    key: "procurement",
    label: "Procurement Essentials",
    short: "Procurement",
    href: "/solutions/procurement-essentials",
    image: "/images/procurement-essentials.jpg",
    alt: "Organised office supplies, IT peripherals, dispatch boxes, and safety PPE",
    eyebrow: "03 · Procurement Essentials",
    headline: "Daily supplies, IT & safety PPE",
    tag: "Scheduled supply",
    icon: ClipboardList,
  },
  {
    key: "events",
    label: "Event Infrastructure",
    short: "Events",
    href: "/solutions/event-infrastructure",
    image: "/images/event-infrastructure.jpg",
    alt: "Modern conference registration desk, seamless stage backdrop, and queue stanchions",
    eyebrow: "04 · Event Infrastructure",
    headline: "Backdrops, desks & queue systems",
    tag: "On-ground setup",
    icon: CalendarRange,
  },
];

const INTERVAL_MS = 4800;

export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = slides[active];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Floating frosted GSTIN chip */}
      <div
        className="animate-float-slow absolute -top-3 right-5 z-20 hidden items-center gap-2 rounded-full border border-line bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-ink shadow-card backdrop-blur-md sm:inline-flex"
        aria-label={`GST registered: ${site.gstin}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
        <span className="font-mono font-bold tracking-tight whitespace-nowrap">
          {site.gstin}
        </span>
        <span className="text-muted">Verified</span>
      </div>

      <div className="grid gap-3 rounded-[28px] border border-white/80 bg-white/90 p-3 shadow-[0_24px_60px_-24px_rgba(24,24,23,0.25)] sm:bg-white/75 sm:backdrop-blur-md sm:p-3.5">
        {/* Crossfade photo stage */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink">
          {slides.map((slide, i) => {
            const isActive = i === active;
            return (
              <div
                key={slide.key}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
                }`}
                aria-hidden={!isActive}
              >
                <Image
                  key={isActive ? `${slide.key}-active` : slide.key}
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className={`object-cover ${isActive ? "ken-burns" : ""}`}
                />
              </div>
            );
          })}

          {/* Editorial dark vignette */}
          <div
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/10"
            aria-hidden="true"
          />

          {/* Top overlay tag */}
          <div className="absolute left-3.5 right-3.5 top-3.5 z-20 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent backdrop-blur-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {current.eyebrow}
            </span>
            <span className="hidden rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink backdrop-blur-sm sm:inline-flex">
              {current.tag}
            </span>
          </div>

          {/* Bottom caption */}
          <div
            key={current.key}
            className="tab-panel-active absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-3"
          >
            <div>
              <p className="font-display text-xl font-extrabold leading-tight text-canvas sm:text-[1.45rem]">
                {current.headline}
              </p>
              <Link
                href={current.href}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent transition hover:text-white"
              >
                Explore {current.short}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <span className="hidden shrink-0 items-center justify-center rounded-xl bg-brand p-2.5 text-white shadow-sm sm:inline-flex">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          {/* Auto-advance progress track */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 h-[3px] bg-white/20"
            aria-hidden="true"
          >
            <div
              key={`${active}-${paused}`}
              className={`h-full bg-gradient-to-r from-brand via-accent to-brand ${
                paused ? "w-full opacity-40" : "progress-fill"
              }`}
            />
          </div>
        </div>

        {/* Interactive vertical switcher tiles */}
        <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Preview service verticals">
          {slides.map((slide, i) => {
            const Icon = slide.icon;
            const isActive = i === active;
            return (
              <button
                key={slide.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition duration-200 ${
                  isActive
                    ? "border-ink bg-ink text-canvas shadow-sm"
                    : "border-line bg-canvas text-ink hover:border-ink/25 hover:bg-white"
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                    isActive
                      ? "bg-brand text-white"
                      : "bg-brand-soft text-brand-dark group-hover:bg-brand group-hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-bold leading-tight">
                  {slide.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact compliance strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent/45 bg-accent/10 px-3.5 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
            <Timer className="h-3.5 w-3.5 text-brand-dark" aria-hidden="true" />
            Hover any tile to preview · 1 contract, 4 verticals
          </span>
          <span className="font-mono text-[10.5px] font-bold text-brand-dark whitespace-nowrap">
            0{active + 1} / 0{slides.length}
          </span>
        </div>
      </div>
    </div>
  );
}
