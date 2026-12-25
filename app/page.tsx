import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Package,
} from "lucide-react";
import ChallengeShowcase from "@/components/ChallengeShowcase";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import HeroShowcase from "@/components/HeroShowcase";
import MetricCounter from "@/components/MetricCounter";
import Reveal from "@/components/Reveal";
import SectorMarquee from "@/components/SectorMarquee";
import SolutionTabs from "@/components/SolutionTabs";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import WorkFilter from "@/components/WorkFilter";
import { industryIcons } from "@/components/industryIcons";
import {
  caseStudies,
  challenges,
  faqs,
  industries,
  metrics,
  phases,
  trustPoints,
  valuePillars,
} from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Narayanaa Enterprise | Integrated Corporate Branding, Printing & Procurement Solutions",
  description:
    "One accountable B2B partner for branding and promotional merchandise, printing and visual communication, procurement essentials and event infrastructure in West Bengal and across India.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — Warm sunrise aurora mesh with frosted glass chrome */}
      <section className="surface-hero relative overflow-hidden border-b border-ink/[0.08]">
        <div
          className="grid-lines-fade pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="animate-pulse-glow pointer-events-none absolute -left-40 top-6 hidden h-[440px] w-[440px] rounded-full bg-brand/12 blur-3xl sm:block"
          aria-hidden="true"
        />
        <div
          className="animate-pulse-glow pointer-events-none absolute -right-24 bottom-0 hidden h-[360px] w-[360px] rounded-full bg-accent/18 blur-3xl sm:block"
          style={{ animationDelay: "3s" }}
          aria-hidden="true"
        />
        <div className="shell relative grid gap-10 py-8 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-12">
          <div className="lg:col-span-6 xl:col-span-7">
            <Reveal immediate>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" aria-hidden="true" />
                Multi-Sector B2B Partner
                <span className="hidden text-muted sm:inline">· West Bengal &amp; Pan-India</span>
              </p>
            </Reveal>
            <Reveal immediate delay={60}>
              <h1 className="mt-5 text-[2.55rem] font-extrabold leading-[1.01] tracking-[-0.03em] text-ink sm:text-[3.4rem] lg:text-[4.15rem]">
                One partner to{" "}
                <span className="font-serif font-normal italic tracking-[-0.01em] text-brand-dark">
                  brand,
                </span>{" "}
                print, supply &amp;{" "}
                <span className="relative inline-block">
                  <span className="font-serif font-normal italic tracking-[-0.01em] text-ink">
                    set up.
                  </span>
                  <span
                    className="absolute -bottom-0.5 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-brand via-accent to-brand-dark"
                    aria-hidden="true"
                  />
                </span>
              </h1>
            </Reveal>
            <Reveal immediate delay={120}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[1.08rem]">
                Stop juggling five separate vendors. Narayanaa Enterprise unifies
                corporate merchandise, commercial printing, operational procurement and
                event infrastructure under{" "}
                <strong className="font-semibold text-ink">one accountable team</strong>.
              </p>
            </Reveal>
            <Reveal immediate delay={160}>
              <ul className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] font-semibold text-ink/80">
                {["Corporate", "Educational", "Industrial", "Government", "Healthcare", "Events"].map(
                  (s, i) => (
                    <li key={s} className="flex items-center gap-2.5">
                      {i > 0 && <span className="text-brand" aria-hidden="true">•</span>}
                      {s}
                    </li>
                  )
                )}
              </ul>
            </Reveal>
            <Reveal immediate delay={200}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary group">
                  <span>Request a Custom Quote</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link href="#solutions" className="btn-secondary group">
                  <span>Explore Solutions</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
            <Reveal immediate delay={240}>
              <ul className="mt-8 grid gap-2.5 border-t border-line/80 pt-5 text-sm text-muted sm:grid-cols-2">
                {trustPoints.map((t) => (
                  <li key={t.label} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-ink">{t.label}:</span>{" "}
                      <span
                        className={
                          t.label === "GST Registered"
                            ? "font-mono text-[12.5px] font-semibold whitespace-nowrap text-ink"
                            : ""
                        }
                      >
                        {t.value}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Interactive 4-vertical photo crossfade deck */}
          <Reveal immediate delay={120} className="lg:col-span-6 xl:col-span-5">
            <HeroShowcase />
          </Reveal>
        </div>
      </section>

      {/* 2. Trust & credibility bar — Champagne stone + frosted glass metric cards */}
      <section
        aria-labelledby="trust-heading"
        className="surface-champagne relative overflow-hidden border-b border-ink/[0.08]"
      >
        <div className="shell pb-5 pt-10 lg:pb-6 lg:pt-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Trust &amp; Credibility</p>
                <h2
                  id="trust-heading"
                  className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-ink sm:text-[2.1rem]"
                >
                  Built for{" "}
                  <span className="font-serif font-normal italic text-brand-dark">
                    enterprise
                  </span>{" "}
                  vendor onboarding
                </h2>
              </div>
              <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-accent/50 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-ink sm:self-auto">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                Verified credentials · Zero invented logos
              </p>
            </div>
          </Reveal>
        </div>

        {/* Edge-to-edge fading sector marquee */}
        <Reveal delay={60}>
          <SectorMarquee />
        </Reveal>

        <div className="shell pb-10 pt-5 lg:pb-12 lg:pt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 70}>
                <div className="glass-light group relative h-full overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-dark/30 hover:bg-white/85 hover:shadow-lift">
                  {/* Animated top accent rule */}
                  <span
                    className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-brand via-accent to-brand-dark transition-transform duration-500 ease-out group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-2">
                    <MetricCounter value={m.value} />
                    <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-muted/70">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-extrabold text-ink">{m.label}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{m.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Problem & resolution — Obsidian dark glass band */}
      <section className="surface-obsidian perf-section relative overflow-hidden border-y border-white/10 py-14 text-canvas sm:py-16 lg:py-20">
        <div
          className="grid-lines-light pointer-events-none absolute inset-0 opacity-45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 top-10 hidden h-80 w-80 rounded-full bg-brand/20 blur-3xl sm:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-28 bottom-10 hidden h-80 w-80 rounded-full bg-accent/15 blur-3xl sm:block"
          aria-hidden="true"
        />
        <div className="shell relative">
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              When Business Can&apos;t Wait
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-canvas sm:text-4xl lg:text-[2.75rem]">
              Eliminate vendor chaos and{" "}
              <span className="font-serif font-normal italic text-accent">
                urgent supply delays
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-canvas/70">
              Toggle between juggling five separate vendors and consolidating under one
              accountable team.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <ChallengeShowcase challenges={challenges} valuePillars={valuePillars} />
          </Reveal>
        </div>
      </section>

      {/* 4. Solutions architecture — Clean warm stone editorial band */}
      <section
        id="solutions"
        className="solutions-stage-bg perf-section relative scroll-mt-28 border-y border-[#E2DDD2] py-14 text-ink sm:py-16 lg:py-20"
      >
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">Integrated Solutions Architecture</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.95rem]">
                  Four verticals.{" "}
                  <span className="font-serif font-normal italic text-brand-dark">
                    One accountable team.
                  </span>
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                  Each vertical works standalone or bundled under one BOQ, one invoice,
                  and one dedicated account manager.
                </p>
              </div>
              <Link
                href="/solutions"
                className="btn-secondary shrink-0 self-start border-[#D5CFC2] bg-white lg:self-auto"
              >
                Compare all solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={60} className="mt-9">
            <SolutionTabs />
          </Reveal>
        </div>
      </section>

      {/* 5. How we work — Mineral slate-mist band with subtle dot grid */}
      <section className="surface-mineral perf-section relative overflow-hidden py-14 sm:py-16 lg:py-20">
        <div
          className="dot-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div className="shell relative">
          <Reveal>
            <p className="eyebrow">How We Work</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
              A predictable 5-step{" "}
              <span className="font-serif font-normal italic text-brand-dark">
                fulfilment workflow
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Hover or click any stage to trace every sign-off checkpoint from BOQ intake
              to ongoing replenishment.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <WorkflowTimeline phases={phases} />
          </Reveal>
        </div>
      </section>

      {/* 6. Industries preview — Soft sage-linen band with frosted glass cards */}
      <section className="surface-sage perf-section relative overflow-hidden border-y border-ink/[0.08] py-14 sm:py-16 lg:py-20">
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">Industries We Serve</p>
                <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
                  Built for diverse sectors, shaped around{" "}
                  <span className="font-serif font-normal italic text-brand-dark">
                    how you operate
                  </span>
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                  From corporate HQs to industrial plants and public institutions — typical
                  deliverables ready under one compliant vendor account.
                </p>
              </div>
              <Link href="/industries" className="btn-secondary shrink-0 self-start lg:self-auto">
                View sector playbooks
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => {
              const Icon = industryIcons[ind.slug] ?? Package;
              return (
                <Reveal key={ind.slug} delay={(i % 3) * 60} className="h-full">
                  <Link
                    href="/industries"
                    className="glass-light group relative flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-dark/35 hover:bg-white/85 hover:shadow-lift"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                      <Image
                        src={ind.image}
                        alt={ind.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                        className="img-zoom object-cover"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-brand-dark shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:bg-ink group-hover:text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-accent backdrop-blur-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-extrabold text-ink transition-colors group-hover:text-brand-dark">
                          {ind.name}
                        </h3>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-muted/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-dark"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-dark/85">
                        {ind.focus}
                      </p>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {ind.summary}
                      </p>

                      <ul className="mt-4 flex min-h-[58px] flex-wrap content-start gap-1.5 border-t border-line pt-3.5">
                        {ind.deliverables.slice(0, 3).map((d) => (
                          <li
                            key={d}
                            className="rounded-md bg-canvas px-2 py-1 text-[11px] font-semibold text-ink/80 border border-line/80"
                          >
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Proof of work preview — Dark obsidian museum gallery band */}
      <section className="surface-obsidian perf-section relative overflow-hidden border-y border-white/10 py-14 text-canvas sm:py-16 lg:py-20">
        <div
          className="grid-lines-light pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-12 hidden h-80 w-80 rounded-full bg-accent/15 blur-3xl sm:block"
          aria-hidden="true"
        />
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                  Proof of Work
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-canvas sm:text-4xl lg:text-[2.75rem]">
                  Project showcase, built on{" "}
                  <span className="font-serif font-normal italic text-accent">
                    verified facts
                  </span>
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-canvas/70">
                  Filter by service line to explore how we scope, execute and deliver across
                  tight corporate and institutional deadlines.
                </p>
              </div>
              <Link
                href="/work"
                className="btn shrink-0 self-start border border-white/20 bg-white/[0.08] text-canvas backdrop-blur-md hover:border-accent/60 hover:bg-white/[0.14] lg:self-auto"
              >
                Open full showcase
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={60} className="mt-8">
            <WorkFilter cases={caseStudies} dark />
          </Reveal>
        </div>
      </section>

      {/* 8. About teaser — Warm parchment aurora with frosted commitment cards */}
      <section className="surface-parchment perf-section relative overflow-hidden border-b border-ink/[0.08] py-14 sm:py-16 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">About Narayanaa Enterprise</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.65rem]">
              More than a vendor.{" "}
              <span className="font-serif font-normal italic text-brand-dark">
                A reliable partner.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every organisation needs visibility, consistency, reliable supplies and
              smooth execution. We bring branding, merchandise, procurement and business
              support together under one accountable partner — reducing coordination work
              and keeping your brand consistent across every touchpoint.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary group">
                <span>Our story, mission &amp; vision</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link href="/why-us" className="btn-secondary">
                Why choose us
              </Link>
            </div>
            <div className="mt-7 grid grid-cols-4 gap-2">
              {[
                { src: "/images/products/custom-apparel.jpg", alt: "Branded corporate apparel" },
                { src: "/images/products/mounted-displays.jpg", alt: "Mounted display signage" },
                { src: "/images/products/it-essentials.jpg", alt: "Office IT peripherals" },
                { src: "/images/products/queue-stanchions.jpg", alt: "Event queue stanchions" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-ink shadow-sm"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="120px"
                    className="img-zoom object-cover"
                  />
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                title: "Reliable Procurement",
                text: "Dependable sourcing for daily consumables and business-critical materials.",
              },
              {
                title: "Professional Brand Support",
                text: "End-to-end expertise across printing, merchandise and workplace visibility.",
              },
              {
                title: "Single-Point Coordination",
                text: "One accountable partner instead of dozens of third-party vendors.",
              },
              {
                title: "Responsive & Scalable",
                text: "Flexible support for urgent single orders and enterprise-wide rollouts.",
              },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 65} className="h-full">
                <div className="glass-light group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-dark/30 hover:bg-white/85 hover:shadow-lift">
                  {/* Soft expanding corner spotlight glow on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand/10 opacity-0 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-100"
                  />
                  <span className="relative block font-display text-3xl font-extrabold leading-none text-brand/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="relative mt-4 text-base font-extrabold text-ink">
                    {c.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">
                    {c.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ — Warm champagne tint with frosted accordion */}
      <section className="surface-champagne perf-section py-14 sm:py-16 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">Frequently Asked Questions</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[2.3rem]">
                Clear answers for{" "}
                <span className="font-serif font-normal italic text-brand-dark">
                  procurement teams
                </span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Still have a question? Email or call directly — we reply with clear,
                written answers.
              </p>
              <div className="mt-6 space-y-2 rounded-2xl border border-line bg-white p-4 text-sm shadow-sm">
                <a
                  href={site.emailHref}
                  className="block font-semibold text-brand-dark underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
                <a
                  href={site.phoneHref}
                  className="block font-mono font-semibold text-ink underline-offset-4 hover:underline"
                >
                  {site.phone}
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={60} className="lg:col-span-8">
            <FAQ items={faqs} />
          </Reveal>
        </div>
      </section>

      <CTASection showQuote />
    </>
  );
}
