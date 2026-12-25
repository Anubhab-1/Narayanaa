import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Quote, Users } from "lucide-react";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { getSolution, solutions, type Solution } from "@/lib/solutions";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

type ThemeConfig = {
  image: string;
  imageAlt: string;
  heroBg: string;
  heroBorder: string;
  headingFont: string;
  quoteFont: string;
  accentText: string;
  accentBg: string;
  accentSoft: string;
  accentBorder: string;
  chipLabel: string;
  stageTag: string;
  cardHover: string;
  showCmyk?: boolean;
  showLifecycle?: boolean;
};

const themes: Record<Solution["visual"], ThemeConfig> = {
  branding: {
    image: "/images/branding-merchandise.jpg",
    imageAlt:
      "Curated corporate branding merchandise including insulated drinkware, embossed notebook, canvas tote, and lanyard",
    heroBg:
      "radial-gradient(ellipse 65% 75% at 88% 12%, rgba(235, 101, 52, 0.14) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 10% 90%, rgba(227, 178, 60, 0.18) 0%, transparent 65%), linear-gradient(150deg, #fcf6f0 0%, #f7ece1 100%)",
    heroBorder: "border-[#E9D7C8]",
    headingFont: "font-fraunces font-semibold tracking-[-0.025em]",
    quoteFont: "font-fraunces italic",
    accentText: "text-[#A8401B]",
    accentBg: "bg-[#A8401B]",
    accentSoft: "bg-[#FBEBE2]",
    accentBorder: "border-[#E4C9B7]",
    chipLabel: "Gift & Merch Atelier",
    stageTag: "Custom Kitting & Engraving",
    cardHover: "hover:border-[#A8401B]/40 hover:-translate-y-1",
  },
  printing: {
    image: "/images/printing-visuals.jpg",
    imageAlt:
      "Modern corporate lobby featuring architectural wayfinding signage, frosted vinyl graphics, and retractable roll-up banner",
    heroBg:
      "radial-gradient(ellipse 60% 70% at 92% 10%, rgba(31, 78, 110, 0.11) 0%, transparent 65%), radial-gradient(ellipse 50% 60% at 8% 92%, rgba(235, 101, 52, 0.08) 0%, transparent 65%), linear-gradient(180deg, #f4f8fa 0%, #ffffff 100%)",
    heroBorder: "border-[#D6E1E7]",
    headingFont: "font-syne font-extrabold uppercase tracking-[-0.025em]",
    quoteFont: "font-serif italic",
    accentText: "text-[#1F4E6E]",
    accentBg: "bg-[#1F4E6E]",
    accentSoft: "bg-[#E9F1F6]",
    accentBorder: "border-[#C9DAE3]",
    chipLabel: "Calibrated Print Studio",
    stageTag: "Large-Format & Signage",
    cardHover: "hover:border-[#1F4E6E]/45 hover:-translate-y-1",
    showCmyk: true,
  },
  procurement: {
    image: "/images/procurement-essentials.jpg",
    imageAlt:
      "Organised enterprise procurement display with dispatch boxes, paper reams, IT peripherals, and safety PPE gear",
    heroBg:
      "radial-gradient(ellipse 60% 70% at 10% 15%, rgba(47, 93, 80, 0.1) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 90% 88%, rgba(227, 178, 60, 0.12) 0%, transparent 65%), linear-gradient(155deg, #f3f7f5 0%, #fcfcfa 58%, #f6f3e9 100%)",
    heroBorder: "border-[#D7E0DC]",
    headingFont: "font-grotesk font-bold tracking-[-0.03em]",
    quoteFont: "font-serif italic",
    accentText: "text-[#2F5D50]",
    accentBg: "bg-[#2F5D50]",
    accentSoft: "bg-[#E8F1EE]",
    accentBorder: "border-[#CAD8D2]",
    chipLabel: "Supply Control Room",
    stageTag: "BOQ & Scheduled Replenishment",
    cardHover: "hover:border-[#2F5D50]/45 hover:-translate-y-1",
  },
  events: {
    image: "/images/event-infrastructure.jpg",
    imageAlt:
      "Contemporary corporate conference registration desk with seamless media wall backdrop, queue stanchions, and signage",
    heroBg:
      "radial-gradient(ellipse 65% 75% at 88% 12%, rgba(227, 178, 60, 0.24) 0%, transparent 65%), radial-gradient(ellipse 50% 60% at 10% 90%, rgba(235, 101, 52, 0.12) 0%, transparent 65%), linear-gradient(145deg, #fffaf0 0%, #f9f1e1 100%)",
    heroBorder: "border-[#E9DCB9]",
    headingFont: "font-display font-extrabold tracking-[-0.03em]",
    quoteFont: "font-serif italic",
    accentText: "text-[#9A5B06]",
    accentBg: "bg-[#9A5B06]",
    accentSoft: "bg-[#FBF0D6]",
    accentBorder: "border-[#E4CF9B]",
    chipLabel: "Stage & Exhibition House",
    stageTag: "Fabrication & On-Ground Setup",
    cardHover: "hover:border-[#9A5B06]/45 hover:-translate-y-1",
    showLifecycle: true,
  },
};

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return { title: "Solution Not Found" };
  return {
    title: solution.metaTitle,
    description: solution.metaDescription,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: `${solution.metaTitle} | ${site.name}`,
      description: solution.metaDescription,
      url: `/solutions/${solution.slug}`,
    },
  };
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const theme = themes[solution.visual];
  const verticalIndex = solutions.findIndex((s) => s.slug === solution.slug) + 1;
  const others = solutions.filter((s) => s.slug !== solution.slug) as Solution[];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.name,
    description: solution.metaDescription,
    provider: {
      "@type": "Organization",
      name: site.legalName,
      telephone: site.phone,
      email: site.email,
    },
    areaServed: [
      { "@type": "State", name: "West Bengal" },
      { "@type": "Country", name: "India" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Bespoke Split Hero tailored to each vertical */}
      <section
        className={`relative overflow-hidden border-b ${theme.heroBorder}`}
        style={{ background: theme.heroBg }}
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal immediate className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border ${theme.accentBorder} bg-white/90 px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] ${theme.accentText} shadow-sm`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${theme.accentBg}`}
                    aria-hidden="true"
                  />
                  0{verticalIndex} · {theme.chipLabel}
                </span>

                {theme.showCmyk && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9DAE3] bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-muted"
                    aria-hidden="true"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-ink" />
                    CMYK
                  </span>
                )}
              </div>

              <h1
                className={`mt-4 ${theme.headingFont} text-[2.15rem] leading-[1.04] text-ink sm:text-5xl lg:text-[3.4rem]`}
              >
                {solution.name}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
                {solution.subtitle}
              </p>

              {theme.showLifecycle && (
                <div className="mt-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/85">
                  {["Planning", "Branding", "Setup", "Support", "Experience"].map(
                    (step, i) => (
                      <span key={step} className="inline-flex items-center gap-1.5">
                        {i > 0 && (
                          <ArrowRight
                            className={`h-3 w-3 ${theme.accentText}`}
                            aria-hidden="true"
                          />
                        )}
                        <span className="rounded-lg border border-[#E4CF9B] bg-white/85 px-2.5 py-1 font-mono text-[11px] font-bold">
                          {step}
                        </span>
                      </span>
                    )
                  )}
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={solution.ctaHref} className="btn-primary group">
                  <span>{solution.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a href={site.phoneHref} className="btn-secondary bg-white/90">
                  Call {site.phone}
                </a>
              </div>
            </Reveal>

            {/* Full-bleed studio photograph */}
            <Reveal immediate delay={100} className="lg:col-span-5">
              <div
                className={`group relative aspect-[4/3] overflow-hidden rounded-[28px] border ${theme.accentBorder} bg-ink shadow-lift`}
              >
                <Image
                  src={theme.image}
                  alt={theme.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="ken-burns object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink shadow-sm backdrop-blur-sm">
                  {theme.stageTag}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10.5px] font-bold text-accent backdrop-blur-sm">
                  0{verticalIndex} / 0{solutions.length}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quote + buyer personas */}
      <section className="surface-champagne py-12 sm:py-14 lg:py-16">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-7">
            <Quote className={`h-8 w-8 ${theme.accentText} opacity-60`} aria-hidden="true" />
            <blockquote
              className={`mt-3 ${theme.quoteFont} text-2xl leading-snug text-ink sm:text-[2rem]`}
            >
              &ldquo;{solution.quote}&rdquo;
            </blockquote>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              {solution.summary}
            </p>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-5">
            <div className="glass-light rounded-[24px] p-6">
              <h2
                className={`flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${theme.accentText}`}
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                Built for these buyers
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {solution.personas.map((p) => (
                  <li
                    key={p}
                    className={`rounded-full border ${theme.accentBorder} ${theme.accentSoft} px-3.5 py-1.5 text-xs font-bold text-ink`}
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Offerings — Obsidian dark glassmorphic showcase */}
      <section className="surface-obsidian relative overflow-hidden border-y border-white/10 py-14 text-canvas sm:py-16 lg:py-20">
        <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {solution.eyebrow}
            </p>
            <h2
              className={`mt-2.5 ${theme.headingFont} text-3xl leading-tight text-canvas sm:text-4xl`}
            >
              {solution.offeringsTitle}
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solution.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 60} className="h-full">
                <article className="glass-dark group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-white/[0.09]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                    <Image
                      src={o.image}
                      alt={o.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                      className="img-zoom object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[10.5px] font-bold text-ink shadow-sm backdrop-blur-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white shadow-sm transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-base font-extrabold leading-snug text-canvas">
                      {o.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-canvas/70">
                      {o.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow — Mineral mist + dot grid */}
      <section className="surface-mineral relative overflow-hidden py-12 sm:py-14 lg:py-16">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p
              className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${theme.accentText}`}
            >
              Execution Flow
            </p>
            <h2
              className={`mt-2.5 ${theme.headingFont} text-3xl leading-tight text-ink sm:text-4xl`}
            >
              {solution.workflowTitle}
            </h2>
          </Reveal>
          <ol
            className={`mt-8 grid gap-4 sm:grid-cols-2 ${
              solution.workflow.length === 3
                ? "lg:grid-cols-3"
                : solution.workflow.length === 4
                  ? "lg:grid-cols-4"
                  : "lg:grid-cols-5"
            }`}
          >
            {solution.workflow.map((w, i) => (
              <Reveal key={w.title} delay={i * 65} className="h-full">
                <li className="glass-light relative h-full overflow-hidden rounded-2xl p-5">
                  <span
                    className={`pointer-events-none absolute right-4 top-2 font-display text-5xl font-extrabold ${theme.accentText} opacity-[0.09]`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] ${theme.accentText}`}
                  >
                    Step 0{i + 1}
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-ink">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {w.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Other verticals with mini photo previews */}
      <section className="surface-parchment border-t border-ink/[0.08] py-12 sm:py-14">
        <div className="shell">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            Combine with another vertical
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-muted">
            One BOQ can cover merchandise, print, supplies and event setup in a single
            consolidated quote.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((o) => {
              const otherTheme = themes[o.visual];
              return (
                <Link
                  key={o.slug}
                  href={`/solutions/${o.slug}`}
                  className="glass-light group flex items-center gap-3.5 rounded-2xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-white/90 hover:shadow-lift"
                >
                  <span className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-ink">
                    <Image
                      src={otherTheme.image}
                      alt={o.shortName}
                      fill
                      sizes="64px"
                      className="img-zoom object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${otherTheme.accentText}`}
                    >
                      {o.eyebrow}
                    </span>
                    <span className="mt-0.5 block truncate text-[14.5px] font-extrabold text-ink">
                      {o.shortName}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition group-hover:text-ink"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="pt-12 sm:pt-14">
        <CTASection
          title={`Ready to price your ${solution.shortName.toLowerCase()} requirement?`}
          description="Upload your BOQ or write a short note. We reply with an itemised quote and a realistic delivery plan."
          primaryLabel={solution.ctaLabel}
          primaryHref={solution.ctaHref}
        />
      </div>
    </>
  );
}
