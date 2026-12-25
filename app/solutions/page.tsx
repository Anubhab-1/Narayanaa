import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import SolutionVisual from "@/components/SolutionVisual";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import { phases } from "@/lib/content";
import { solutions, type Solution } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Solutions | Branding, Printing, Procurement & Event Infrastructure",
  description:
    "Explore the four integrated service verticals of Narayanaa Enterprise: branding and promotional merchandise, printing and visual communication, procurement essentials and event infrastructure.",
  alternates: { canonical: "/solutions" },
};

const thumbMap: Record<Solution["visual"], string> = {
  branding: "/images/branding-merchandise.jpg",
  printing: "/images/printing-visuals.jpg",
  procurement: "/images/procurement-essentials.jpg",
  events: "/images/event-infrastructure.jpg",
};

export default function SolutionsPage() {
  return (
    <>
      {/* Studio Blueprint Hero — Slate-Sand gradient + Space Grotesk + Interactive Thumbnail Index */}
      <section
        className="relative overflow-hidden border-b border-[#DFE4E6]"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 8% 12%, rgba(71, 98, 112, 0.08) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 92% 85%, rgba(235, 101, 52, 0.1) 0%, transparent 65%), linear-gradient(160deg, #f5f7f8 0%, #fcfbfa 52%, #f9f4ed 100%)",
        }}
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal immediate className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink/75 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                Solutions Hub · 04 Integrated Verticals
              </p>
              <h1 className="mt-4 font-grotesk text-[2.25rem] font-bold leading-[1.03] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.7rem]">
                Four verticals engineered as{" "}
                <span className="text-brand-dark">one supply chain.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
                Buy one vertical standalone or combine all four under one BOQ, one
                account manager, and one consolidated GST invoice.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary group">
                  <span>Request a Combined Quote</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
                <Link href="#verticals" className="btn-secondary">
                  Jump to verticals
                </Link>
              </div>
            </Reveal>

            {/* Interactive 4-vertical photo index strip */}
            <Reveal immediate delay={100} className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-2.5">
                {solutions.map((s, i) => (
                  <a
                    key={s.slug}
                    href={`#vertical-${s.slug}`}
                    className="group flex items-center gap-2.5 rounded-2xl border border-[#DCE1E3] bg-white/90 p-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-dark/40 hover:bg-white hover:shadow-card"
                  >
                    <span className="relative h-12 w-14 shrink-0 overflow-hidden rounded-xl bg-ink">
                      <Image
                        src={thumbMap[s.visual]}
                        alt={s.shortName}
                        fill
                        sizes="56px"
                        className="img-zoom object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] font-bold text-brand-dark">
                        0{i + 1}
                      </span>
                      <span className="block truncate font-grotesk text-[12.5px] font-bold text-ink">
                        {s.shortName}
                      </span>
                    </span>
                    <ArrowDownRight className="mr-1 h-3.5 w-3.5 shrink-0 text-muted transition group-hover:text-brand-dark" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="verticals" className="surface-champagne scroll-mt-28 py-12 sm:py-14 lg:py-16">
        <div className="shell space-y-8">
          {solutions.map((s, i) => (
            <Reveal key={s.slug}>
              <article
                id={`vertical-${s.slug}`}
                className="glass-light group scroll-mt-28 grid gap-8 rounded-[28px] p-6 transition-all duration-300 hover:border-brand-dark/25 hover:bg-white/85 hover:shadow-lift sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <SolutionVisual variant={s.visual} title={s.name} />
                </div>
                <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-dark">
                    Module 0{i + 1} · {s.eyebrow}
                  </p>
                  <h2 className="mt-2.5 font-grotesk text-2xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
                    {s.name}
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-muted">{s.summary}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {s.offerings.map((o) => (
                      <li
                        key={o.title}
                        className="group/item flex items-center gap-2.5 rounded-xl border border-line bg-canvas p-2 text-xs font-bold text-ink transition hover:border-ink/20 hover:bg-white"
                      >
                        <span className="relative h-11 w-12 shrink-0 overflow-hidden rounded-lg bg-ink">
                          <Image
                            src={o.image}
                            alt={o.imageAlt}
                            fill
                            sizes="48px"
                            className="img-zoom object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{o.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={`/solutions/${s.slug}`} className="btn-primary">
                      Explore {s.shortName}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link href={s.ctaHref} className="btn-secondary">
                      {s.ctaLabel}
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="surface-mineral relative overflow-hidden border-t border-ink/[0.08] py-12 sm:py-14 lg:py-16">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p className="eyebrow">One Workflow, Every Vertical</p>
            <h2 className="mt-3 max-w-3xl font-grotesk text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl">
              The same five checkpoints for every order.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Whether you order 50 welcome kits, a full signage program or a monthly supply
              contract, the process stays predictable.
            </p>
          </Reveal>
          <Reveal delay={60}>
            <WorkflowTimeline phases={phases} />
          </Reveal>
        </div>
      </section>

      <div className="pt-12 sm:pt-14">
        <CTASection
          title="Not sure which vertical fits your requirement?"
          description="Send us the requirement. We will map it to the right verticals and return one combined, itemised quote."
        />
      </div>
    </>
  );
}
