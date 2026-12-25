import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import WorkFilter from "@/components/WorkFilter";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work & Case Studies | Project Showcase",
  description:
    "Project showcase from Narayanaa Enterprise: onboarding rollouts, academic conclave setups and industrial procurement consolidation. Filter by branding, printing, procurement and events.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      {/* Exhibition Gallery Hero — Crisp Monochrome White + Syne Art-Director Font + Editorial Counter Strip */}
      <section
        className="relative overflow-hidden border-b border-ink"
        style={{
          background:
            "radial-gradient(ellipse 50% 65% at 95% 8%, rgba(235, 101, 52, 0.08) 0%, transparent 65%), linear-gradient(180deg, #ffffff 0%, #faf7f4 100%)",
        }}
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal immediate className="lg:col-span-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-ink/60">
                Exhibition Archive · Narayanaa Enterprise
              </p>
              <h1 className="mt-4 font-syne text-[2.3rem] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[4rem]">
                Work built for{" "}
                <span className="text-brand-dark">real</span> deadlines.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                Browse curated project briefs by service vertical — each documenting scope,
                operational challenge, and delivered execution.
              </p>
            </Reveal>

            <Reveal immediate delay={100} className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="flex flex-col gap-4 border-t border-ink pt-4 lg:w-72 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div className="flex items-baseline justify-between border-b border-line pb-2.5">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted">
                    Published Briefs
                  </span>
                  <span className="font-syne text-2xl font-extrabold text-ink">
                    0{caseStudies.length}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-b border-line pb-2.5">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted">
                    Core Verticals
                  </span>
                  <span className="font-syne text-2xl font-extrabold text-brand-dark">
                    04
                  </span>
                </div>
                <Link href="/contact" className="btn-dark w-full">
                  Start Your Project
                  <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="surface-obsidian relative overflow-hidden py-12 text-canvas sm:py-14 lg:py-16">
        <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <WorkFilter cases={caseStudies} dark />
          </Reveal>

          <Reveal delay={80}>
            <div className="glass-dark mt-10 grid gap-6 rounded-[28px] p-7 lg:grid-cols-12 lg:items-center sm:p-9">
              <div className="lg:col-span-5">
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-accent">
                  Our Proof Standard
                </p>
                <h2 className="mt-2 font-syne text-2xl font-extrabold leading-tight tracking-[-0.02em] text-canvas">
                  No invented logos. No invented numbers.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-canvas/75 lg:col-span-7">
                Every project card on this page uses our verified brief structure. Client
                names, logos, photos and measured results are published only after written
                approval. For references relevant to your sector, contact our team directly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Have a project with a hard deadline?"
        description="Send the brief, the quantity and the date. We will confirm feasibility and build a delivery plan before you commit."
        primaryLabel="Share Your Project Brief"
      />
    </>
  );
}
