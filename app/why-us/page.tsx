import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeIndianRupee,
  FileCheck2,
  HeartHandshake,
  Layers,
  LifeBuoy,
  ListChecks,
  ShieldCheck,
  Truck,
} from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Reveal from "@/components/Reveal";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import { faqs, phases } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why Narayanaa | Single-Point Accountability & Procurement SLAs",
  description:
    "Why procurement teams choose Narayanaa Enterprise: one accountable partner, transparent itemised quotes, quality sign-off, timed dispatch and formal GST-compliant invoicing.",
  alternates: { canonical: "/why-us" },
};

const differentiators = [
  {
    icon: Layers,
    title: "One partner instead of five vendors",
    text: "Merchandise, print, supplies and event setup sit with one account manager, so you make one call and track one quote.",
  },
  {
    icon: ListChecks,
    title: "Transparent, itemised quotations",
    text: "Every quote lists material specs, volume tiers and delivery timelines. No hidden charges and no vague lump sums.",
  },
  {
    icon: FileCheck2,
    title: "Sign-off before full production",
    text: "Digital mockups or physical samples are approved before a full run. This removes mismatch risk and rework cost.",
  },
  {
    icon: Truck,
    title: "Timed dispatch with on-ground support",
    text: "Direct logistics across West Bengal and coordinated courier or freight across India. On-site setup for events.",
  },
  {
    icon: ShieldCheck,
    title: "GST-compliant vendor onboarding",
    text: `Registered under GSTIN ${site.gstin}, with formal tax invoices, e-way bills and standard onboarding documents.`,
  },
  {
    icon: LifeBuoy,
    title: "Replenishment after delivery",
    text: "Recurring supply schedules, reorder support and consumption tracking for multi-branch offices and plants.",
  },
];

const sla = [
  { label: "Quotation", value: "Itemised quote shared after BOQ review, on a committed response window." },
  { label: "Sampling", value: "Digital mockup or physical sample shared before production." },
  { label: "Standard merchandise", value: "7 to 14 business days, based on specification." },
  { label: "Fast-track", value: "Available for urgent onboarding and event setups, based on stock and artwork sign-off." },
  { label: "Recurring supply", value: "Monthly schedules agreed at contract stage, with named account owner." },
  { label: "Invoicing", value: "Formal GST tax invoice with e-way bill support for dispatch." },
];

export default function WhyUsPage() {
  return (
    <>
      {/* Precision Performance Hero — Cool Slate-Ivory & Copper + Space Grotesk + Hero Metric Strip */}
      <section
        className="relative overflow-hidden border-b border-[#DCE2E3]"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 92% 18%, rgba(235, 101, 52, 0.09) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 6% 90%, rgba(56, 86, 98, 0.09) 0%, transparent 65%), linear-gradient(180deg, #f4f7f7 0%, #ffffff 100%)",
        }}
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <Reveal immediate className="max-w-4xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#355460]">
              Precision &amp; Accountability · SLA Overview
            </p>
            <h1 className="mt-4 font-grotesk text-[2.25rem] font-bold leading-[1.03] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.65rem]">
              Single-point accountability,{" "}
              <span className="text-[#355460]">zero vendor chaos.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
              Procurement teams do not need another supplier. They need one partner who
              answers, quotes clearly, and hits the date written on the PO.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Request a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/work" className="btn-secondary">
                See our project approach
              </Link>
            </div>
          </Reveal>

          {/* Bold numeric proof strip right inside the hero */}
          <Reveal immediate delay={100}>
            <div className="mt-10 grid gap-3 border-t border-[#DCE2E3] pt-6 sm:grid-cols-3">
              {[
                { metric: "5 → 1", label: "Vendor Consolidation", detail: "One contact & one invoice" },
                { metric: "100%", label: "GST Compliant", detail: site.gstin },
                { metric: "7–14d", label: "Standard Production", detail: "Fast-track available on request" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-baseline justify-between gap-4 rounded-2xl border border-[#DCE2E3] bg-white/90 px-5 py-4 shadow-sm"
                >
                  <div>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#355460]">
                      {s.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{s.detail}</p>
                  </div>
                  <p className="font-grotesk text-2xl font-bold tracking-tight text-ink whitespace-nowrap sm:text-3xl">
                    {s.metric}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-mineral relative overflow-hidden py-12 sm:py-14 lg:py-16">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#355460]">
              Six Differentiators
            </p>
            <h2 className="mt-2.5 font-grotesk text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
              What changes when you consolidate
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 65} className="h-full">
                <article className="glass-light group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#355460]/40 hover:bg-white/90 hover:shadow-lift">
                  <span
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#355460]/10 opacity-0 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF2F3] text-[#355460] transition-colors duration-300 group-hover:bg-[#355460] group-hover:text-white">
                    <d.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="relative mt-5 font-grotesk text-lg font-bold leading-snug text-ink">
                    {d.title}
                  </h2>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive SLA Ledger — Obsidian Dark Band */}
      <section className="surface-obsidian relative overflow-hidden border-y border-white/10 py-12 text-canvas sm:py-14 lg:py-16">
        <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                Working Commitments
              </p>
              <h2 className="mt-2.5 font-grotesk text-3xl font-bold leading-tight text-canvas">
                Clear SLAs at every stage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-canvas/70">
                Exact timelines and specs are confirmed in writing for every quotation and
                purchase order.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-xs font-semibold text-canvas backdrop-blur-md">
                  <BadgeIndianRupee className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {site.gstin}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-xs font-semibold text-canvas backdrop-blur-md">
                  <HeartHandshake className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Named owner
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={80} className="lg:col-span-8">
            <dl className="glass-dark overflow-hidden rounded-2xl">
              {sla.map((row, ri) => (
                <div
                  key={row.label}
                  className="group grid gap-1 border-b border-white/10 border-l-[3px] border-l-transparent px-5 py-4 transition-all last:border-b-0 hover:border-l-accent hover:bg-white/[0.06] sm:grid-cols-12 sm:gap-4 sm:px-6"
                >
                  <dt className="flex items-center gap-2.5 font-grotesk text-sm font-bold text-canvas sm:col-span-4">
                    <span className="font-mono text-[10px] text-accent">
                      0{ri + 1}
                    </span>
                    {row.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-canvas/75 sm:col-span-8">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="surface-champagne py-12 sm:py-14 lg:py-16">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#355460]">
              Procurement Workflow
            </p>
            <h2 className="mt-2.5 font-grotesk text-3xl font-bold text-ink sm:text-4xl">
              Five steps, zero guesswork
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <WorkflowTimeline phases={phases} />
          </Reveal>
        </div>
      </section>

      <section className="surface-parchment border-t border-ink/[0.08] py-12 sm:py-14 lg:py-16">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Common Questions</p>
            <h2 className="mt-2.5 font-grotesk text-3xl font-bold text-ink">
              Vendor onboarding FAQs
            </h2>
          </Reveal>
          <Reveal delay={60} className="mt-8">
            <FAQ items={faqs} />
          </Reveal>
        </div>
      </section>

      <div className="pt-12 sm:pt-14">
        <CTASection
          title="Put us on your vendor panel"
          description="Send your requirement or onboarding checklist. We will share the documents you need."
          primaryLabel="Start Vendor Onboarding"
        />
      </div>
    </>
  );
}
