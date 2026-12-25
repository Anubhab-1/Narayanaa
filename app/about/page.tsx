import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Clock,
  Compass,
  Eye,
  Target,
  Users,
} from "lucide-react";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { metrics } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Mission, Vision & Quality Governance",
  description:
    "Narayanaa Enterprise was built to simplify business needs through integrated branding, promotional merchandise, procurement support and business solutions. Read our mission, vision and commitments.",
  alternates: { canonical: "/about" },
};

const commitments = [
  {
    n: "01",
    title: "Reliable Procurement",
    text: "Dependable sourcing for everyday consumables and business-critical materials.",
    icon: Boxes,
  },
  {
    n: "02",
    title: "Professional Brand Support",
    text: "End-to-end expertise across precision printing, uniform merchandise and office visibility.",
    icon: Eye,
  },
  {
    n: "03",
    title: "Single-Point Coordination",
    text: "Remove the stress of tracking dozens of third-party vendors with one accountable partner.",
    icon: Users,
  },
  {
    n: "04",
    title: "Responsive & Scalable Support",
    text: "Flexible operations that handle urgent single orders and enterprise-wide rollouts.",
    icon: Clock,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Craft & Heritage Hero — Warm Parchment & Honey-Sand + Fraunces Literary Serif + Editorial Double Rule */}
      <section
        className="relative overflow-hidden border-b border-[#E3D8C6]"
        style={{
          background:
            "radial-gradient(ellipse 65% 75% at 15% 15%, rgba(227, 178, 60, 0.18) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 90% 88%, rgba(201, 72, 26, 0.08) 0%, transparent 65%), linear-gradient(145deg, #fbf7ee 0%, #f5ede0 100%)",
        }}
      >
        <div className="shell py-10 sm:py-12 lg:py-16">
          <div className="border-y border-[#D8CBB5] py-8 sm:py-10">
            <Reveal immediate className="max-w-4xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C5B2B]">
                Our Story · Est. in Sonarpur, West Bengal
              </p>
              <h1 className="mt-4 font-fraunces text-[2.3rem] font-semibold leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.6rem]">
                More than a vendor.{" "}
                <span className="italic text-[#8C5B2B]">A lasting business partner.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-[1.08rem]">
                {site.descriptor}. Founded to eliminate multi-vendor friction with one
                dependable, accountable team.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-dark group">
                  <span>Work With Us</span>
                  <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
                <Link href="/compliance" className="btn-secondary border-[#D4C6B0] bg-white/80">
                  GST &amp; compliance details
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Narrative + Registered Stamp Card */}
      <section className="surface-champagne py-12 sm:py-14 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C5B2B]">
              Chapter 01 · The Narrative
            </p>
            <h2 className="mt-3 font-fraunces text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Built to simplify how organisations buy and brand
            </h2>
            <div className="mt-5 space-y-4 text-base leading-[1.72] text-muted">
              <p className="first-letter:float-left first-letter:mr-2.5 first-letter:font-fraunces first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.85] first-letter:text-[#8C5B2B]">
                Every organisation needs visibility, consistency, reliable supplies and
                smooth execution. Narayanaa Enterprise was founded to simplify these needs
                through integrated branding, promotional merchandise, procurement support
                and business solutions.
              </p>
              <p>
                By bringing multiple services under one trusted partner, we help
                organisations reduce coordination work, improve efficiency and keep their
                brand consistent across every touchpoint.
              </p>
              <p>
                Today we work with corporate, educational, industrial, government,
                healthcare and event teams across West Bengal and India. Our promise stays
                the same: one accountable team, clear quotes and reliable delivery.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  src: "/images/hero-showcase.jpg",
                  alt: "Curated employee welcome kit box and merchandise",
                  label: "Merchandise",
                },
                {
                  src: "/images/products/mounted-displays.jpg",
                  alt: "Minimalist framed corporate display boards",
                  label: "Print & Display",
                },
                {
                  src: "/images/products/packaging-pantry.jpg",
                  alt: "Corrugated kraft dispatch boxes for procurement",
                  label: "Procurement",
                },
                {
                  src: "/images/products/queue-stanchions.jpg",
                  alt: "Chrome event queue stanchions with braided rope",
                  label: "Event Setup",
                },
              ].map((item) => (
                <figure
                  key={item.src}
                  className="group overflow-hidden rounded-2xl border border-[#E0D4C2] bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 45vw, 18vw"
                      className="img-zoom object-cover"
                    />
                  </div>
                  <figcaption className="px-2.5 py-2 text-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#8C5B2B]">
                    {item.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="glass-light rounded-[28px] p-6 sm:p-8">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8C5B2B]">
                Registered Office
              </p>
              <p className="mt-3 font-fraunces text-xl font-semibold leading-snug text-ink">
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.country}
              </p>
              <dl className="mt-6 space-y-3 border-t border-[#E0D4C2] pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">GSTIN</dt>
                  <dd className="font-mono text-[13px] font-bold text-ink whitespace-nowrap">
                    {site.gstin}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Phone</dt>
                  <dd className="font-mono font-semibold text-ink">
                    <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Email</dt>
                  <dd className="break-all text-right font-semibold text-ink">
                    <a href={site.emailHref} className="underline-offset-4 hover:underline">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Social</dt>
                  <dd className="font-semibold text-ink">{site.socialHandle}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision Split — Obsidian Dark Band */}
      <section className="surface-obsidian relative overflow-hidden border-y border-white/10 py-12 text-canvas sm:py-14 lg:py-16">
        <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              Chapter 02 · Purpose
            </p>
            <h2 className="mt-2.5 font-fraunces text-3xl font-semibold text-canvas sm:text-4xl">
              Mission and vision
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <article className="glass-dark group relative h-full overflow-hidden rounded-[28px] p-7 text-canvas transition-transform duration-300 hover:-translate-y-1 sm:p-9">
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-accent via-brand to-accent"
                  aria-hidden="true"
                />
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-canvas/10">
                  <Target className="h-5 w-5 text-accent" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Our Mission
                </h3>
                <p className="mt-3 font-fraunces text-xl italic leading-snug sm:text-2xl">
                  To provide dependable branding, merchandise, procurement and business
                  support solutions that help organisations work efficiently and create
                  lasting impressions.
                </p>
              </article>
            </Reveal>
            <Reveal delay={90}>
              <article className="glass-dark group relative h-full overflow-hidden rounded-[28px] p-7 text-canvas transition-transform duration-300 hover:-translate-y-1 sm:p-9">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/20">
                  <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Our Vision
                </h3>
                <p className="mt-3 font-fraunces text-xl italic leading-snug text-canvas sm:text-2xl">
                  To become a trusted business solutions partner across corporate,
                  educational, industrial and institutional sectors.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core commitments — Warm Parchment + Glass Cards */}
      <section className="surface-parchment py-12 sm:py-14 lg:py-16">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C5B2B]">
              Chapter 03 · Core Commitments
            </p>
            <h2 className="mt-2.5 font-fraunces text-3xl font-semibold text-ink sm:text-4xl">
              What you can expect in every engagement
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c, i) => (
              <Reveal key={c.n} delay={i * 65} className="h-full">
                <article className="glass-light group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8C5B2B]/40 hover:bg-white/90 hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5ECE0] text-[#8C5B2B] transition-colors group-hover:bg-[#8C5B2B] group-hover:text-white">
                      <c.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-fraunces text-lg font-semibold italic text-[#8C5B2B]/50">
                      {c.n}
                    </span>
                  </div>
                  <h3 className="mt-5 font-fraunces text-base font-semibold leading-snug text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[#E3D8C6] bg-[#FCF9F3] p-5"
                >
                  <p className="font-fraunces text-3xl font-semibold text-[#8C5B2B]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">{m.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{m.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Let's build a long-term supply partnership"
        description="Start with one order. Scale to recurring procurement when you are ready."
        primaryLabel="Talk to Our Team"
      />
    </>
  );
}
