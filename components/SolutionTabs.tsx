"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarRange,
  ClipboardList,
  Package,
  Printer,
  type LucideIcon,
} from "lucide-react";
import { solutions, type Solution } from "@/lib/solutions";

const verticalMeta: Record<
  Solution["visual"],
  { src: string; alt: string; icon: LucideIcon; tag: string; lead: string }
> = {
  branding: {
    src: "/images/branding-merchandise.jpg",
    alt: "Custom corporate onboarding merchandise kit and drinkware",
    icon: Package,
    tag: "Onboarding & Gifting",
    lead: "Identity you can hold.",
  },
  printing: {
    src: "/images/printing-visuals.jpg",
    alt: "Architectural corporate signage and retractable roll-up banner",
    icon: Printer,
    tag: "Signage & Display",
    lead: "Presence that commands the room.",
  },
  procurement: {
    src: "/images/procurement-essentials.jpg",
    alt: "Organised office supplies, IT peripherals, and safety PPE",
    icon: ClipboardList,
    tag: "Recurring Supply",
    lead: "Operations that never stall.",
  },
  events: {
    src: "/images/event-infrastructure.jpg",
    alt: "Corporate conference registration desk, backdrop, and queue stanchions",
    icon: CalendarRange,
    tag: "Fabrication & Setup",
    lead: "Built to perform on show day.",
  },
};

export default function SolutionTabs() {
  const [active, setActive] = useState(0);
  const [hoveredOffering, setHoveredOffering] = useState<number | null>(null);
  const current = solutions[active];
  const meta = verticalMeta[current.visual];
  const previewOffering =
    hoveredOffering !== null ? current.offerings[hoveredOffering] : null;
  const stageSrc = previewOffering ? previewOffering.image : meta.src;
  const stageAlt = previewOffering ? previewOffering.imageAlt : meta.alt;
  const stageTag = previewOffering ? previewOffering.title : meta.tag;
  const stageLead = previewOffering ? previewOffering.title : meta.lead;

  const tabId = (i: number) => `sol-tab-${i}`;
  const panelId = (i: number) => `sol-panel-${i}`;

  const selectVertical = (i: number) => {
    setActive(i);
    setHoveredOffering(null);
  };

  return (
    <div>
      {/* Crisp editorial pill switcher */}
      <div
        role="tablist"
        aria-label="Service verticals"
        className="no-scrollbar flex gap-2 overflow-x-auto pb-2"
      >
        {solutions.map((s, i) => {
          const isActive = active === i;
          const Icon = verticalMeta[s.visual].icon;
          return (
            <button
              key={s.slug}
              id={tabId(i)}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={panelId(i)}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectVertical(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  const next = (i + 1) % solutions.length;
                  selectVertical(next);
                  document.getElementById(tabId(next))?.focus();
                }
                if (e.key === "ArrowLeft") {
                  const prev = (i - 1 + solutions.length) % solutions.length;
                  selectVertical(prev);
                  document.getElementById(tabId(prev))?.focus();
                }
              }}
              className={`group inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "border-ink bg-ink text-canvas shadow-sm"
                  : "border-[#D8D2C5] bg-white/80 text-ink/75 hover:border-ink/35 hover:bg-white hover:text-ink"
              }`}
            >
              <Icon
                className={`h-4 w-4 transition ${
                  isActive ? "text-accent" : "text-brand-dark"
                }`}
                aria-hidden="true"
              />
              <span className="font-mono text-[10.5px] font-bold opacity-65">
                0{i + 1}
              </span>
              <span className="whitespace-nowrap">{s.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Open split editorial stage directly on warm stone canvas */}
      <div
        key={current.slug}
        id={panelId(active)}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        className="tab-panel-active mt-6 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12"
      >
        {/* Left: Crisp 4:3 studio photograph stage paired with workflow rail */}
        <div className="flex flex-col gap-3 lg:col-span-5 lg:self-start lg:sticky lg:top-28">
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-ink shadow-[0_24px_56px_-24px_rgba(24,24,23,0.3)]">
            <Image
              key={stageSrc}
              src={stageSrc}
              alt={stageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/10"
              aria-hidden="true"
            />

            {/* Top badges */}
            <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink shadow-sm backdrop-blur-sm">
                {stageTag}
              </span>
              <span className="font-display text-4xl font-extrabold leading-none text-white/40 tabular-nums">
                {hoveredOffering !== null ? `0${hoveredOffering + 1}` : `0${active + 1}`}
              </span>
            </div>

            {/* Bottom caption */}
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-serif text-2xl italic leading-tight text-canvas sm:text-[1.75rem]">
                {stageLead}
              </p>
            </div>
          </div>

          {/* Workflow rail neatly underneath the 4:3 frame */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#D8D2C5] bg-white/90 p-3 shadow-sm">
            {current.workflow.map((w, wi) => (
              <div key={w.title} className="flex items-center gap-1.5">
                {wi > 0 && (
                  <ArrowRight className="h-3 w-3 text-brand-dark/70" aria-hidden="true" />
                )}
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F1E9] px-2.5 py-1 text-[11px] font-semibold text-ink">
                  <span className="font-mono text-[10px] font-bold text-brand-dark">
                    {wi + 1}
                  </span>
                  {w.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Clean open typography directly on warm stone */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-brand-dark">
              Vertical 0{active + 1} of 0{solutions.length} · {current.eyebrow}
            </p>

            <h3 className="mt-3 text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-ink sm:text-4xl">
              {current.name}
            </h3>

            <p className="mt-4 font-serif text-2xl italic leading-snug text-ink/85">
              &ldquo;{current.quote}&rdquo;
            </p>

            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">
              {current.summary}
            </p>

            {/* Interactive offering thumbnails — hover to preview in the main stage */}
            <div className="mt-7 border-t border-[#D8D2C5] pt-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">
                  Product Lineup · Hover to preview
                </p>
                {hoveredOffering !== null && (
                  <button
                    type="button"
                    onClick={() => setHoveredOffering(null)}
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-brand-dark hover:underline"
                  >
                    Reset view
                  </button>
                )}
              </div>
              <ul
                className="grid gap-2.5 sm:grid-cols-2"
                onMouseLeave={() => setHoveredOffering(null)}
              >
                {current.offerings.map((o, oi) => {
                  const isPreviewed = hoveredOffering === oi;
                  return (
                    <li key={o.title}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredOffering(oi)}
                        onFocus={() => setHoveredOffering(oi)}
                        onClick={() => setHoveredOffering(oi)}
                        className={`group flex w-full items-center gap-3 rounded-2xl border p-2 text-left backdrop-blur-lg transition duration-200 ${
                          isPreviewed
                            ? "border-ink/40 bg-white/95 shadow-card"
                            : "border-white/70 bg-white/55 hover:border-ink/25 hover:bg-white/85"
                        }`}
                      >
                        <span className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-ink">
                          <Image
                            src={o.image}
                            alt={o.imageAlt}
                            fill
                            sizes="64px"
                            className="img-zoom object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1 pr-1">
                          <span className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold text-brand-dark/80">
                              0{oi + 1}
                            </span>
                            <span className="truncate text-[13.5px] font-bold text-ink transition group-hover:text-brand-dark">
                              {o.title}
                            </span>
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-xs text-muted">
                            {o.description}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Bottom personas + CTAs */}
          <div className="mt-8 flex flex-col gap-5 border-t border-[#D8D2C5] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/solutions/${current.slug}`} className="btn-primary group">
                <span>Explore {current.shortName}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={current.ctaHref}
                className="btn-secondary border-[#D5CFC2] bg-white"
              >
                {current.ctaLabel}
              </Link>
            </div>

            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              For {current.personas[0]} &amp; {current.personas[1]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
