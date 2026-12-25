import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { industryIcons } from "@/components/industryIcons";
import { industries } from "@/lib/content";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Industries We Serve | Corporate, Industrial, Education, Government, Healthcare & Events",
  description:
    "Sector playbooks for corporate offices, manufacturing and industrial plants, educational institutions, government bodies, healthcare organisations and events and exhibitions.",
  alternates: { canonical: "/industries" },
};

const valueHighlights = [
  "Integrated Support",
  "Reliable Procurement",
  "Brand Visibility",
  "Operational Efficiency",
  "Business Continuity",
  "Procurement Excellence",
  "Event Infrastructure",
];

export default function IndustriesPage() {
  return (
    <>
      {/* Sector Atlas Hero — Sage-Cream & Soft Gold + Fraunces Optical Serif + Quick-Jump Sector Index */}
      <section
        className="relative overflow-hidden border-b border-[#DDE2D7]"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 88% 15%, rgba(114, 138, 108, 0.12) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 10% 90%, rgba(227, 178, 60, 0.16) 0%, transparent 65%), linear-gradient(155deg, #f6f8f4 0%, #fcfbf7 55%, #f7f1e3 100%)",
        }}
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <Reveal immediate className="max-w-4xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4C6449]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4C6449]" aria-hidden="true" />
              Sector Atlas · 06 Dedicated Playbooks
            </p>
            <h1 className="mt-4 font-fraunces text-[2.35rem] font-semibold leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.65rem]">
              Tailored execution for{" "}
              <span className="italic text-[#3D543A]">six distinct sectors</span>.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
              Every organisation buys, brands, and operates differently. Jump directly to
              your sector playbook below for typical deliverables and recommended vertical
              mixes.
            </p>

            {/* Quick-jump sector anchor chips */}
            <div className="mt-7 flex flex-wrap gap-2">
              {industries.map((ind, i) => (
                <a
                  key={ind.slug}
                  href={`#sector-${ind.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4DCCE] bg-white/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-[#4C6449] hover:bg-[#4C6449] hover:text-white"
                >
                  <span className="font-mono text-[10px] opacity-65">0{i + 1}</span>
                  {ind.name}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-sage py-12 sm:py-14 lg:py-16">
        <div className="shell">
          <Reveal>
            <p className="max-w-3xl border-l-[3px] border-[#4C6449] pl-5 font-fraunces text-2xl italic leading-snug text-ink sm:text-[1.75rem]">
              &ldquo;Every organisation works differently. We provide flexible support
              solutions that align with their unique requirements.&rdquo;
              <span className="mt-2 block font-mono text-[11px] font-bold not-italic uppercase tracking-[0.14em] text-[#4C6449]">
                — Narayanaa Enterprise
              </span>
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => {
              const Icon = industryIcons[ind.slug] ?? Check;
              return (
                <Reveal key={ind.slug} delay={(i % 3) * 65} className="h-full">
                  <article
                    id={`sector-${ind.slug}`}
                    className="glass-light group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#4C6449]/45 hover:bg-white/90 hover:shadow-lift"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                      <Image
                        src={ind.image}
                        alt={ind.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 32vw"
                        className="img-zoom object-cover"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-[#3D543A] shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#3D543A] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="absolute bottom-3 right-4 font-fraunces text-2xl font-semibold italic text-white/90">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-fraunces text-xl font-semibold text-ink">
                        {ind.name}
                      </h2>
                      <p className="mt-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#4C6449]">
                        {ind.focus}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{ind.summary}</p>
                      <div className="mt-5 border-t border-line pt-4">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                          Typical deliverables
                        </p>
                        <ul className="mt-3 grid gap-2">
                          {ind.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-sm text-ink">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4C6449]" strokeWidth={3} aria-hidden="true" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="surface-obsidian relative overflow-hidden border-y border-white/10 py-10 text-canvas sm:py-12">
        <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="shell relative">
          <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
            Enterprise value highlights
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {valueHighlights.map((v) => (
              <li
                key={v}
                className="rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-sm font-semibold text-canvas backdrop-blur-md"
              >
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-parchment py-12 sm:py-14 lg:py-16">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#4C6449]">
              Map Your Requirement
            </p>
            <h2 className="mt-2.5 font-fraunces text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Which verticals fit your sector?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Most sector needs combine two or more of our four verticals. These are the
              most common pairings.
            </p>
          </Reveal>
          <div className="glass-light mt-8 overflow-hidden rounded-2xl">
            <div className="hidden grid-cols-12 gap-4 border-b border-[#E1E5DC] bg-[#F4F6F1] px-6 py-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#4C6449] md:grid">
              <span className="col-span-4">Sector</span>
              <span className="col-span-4">Primary need</span>
              <span className="col-span-4">Suggested verticals</span>
            </div>
            <ul className="divide-y divide-line">
              {[
                { sector: "Corporate Offices", need: "Onboarding, gifting, workplace supplies", verts: ["Branding & Merchandise", "Procurement & Essentials"] },
                { sector: "Manufacturing & Industrial", need: "Safety compliance and plant branding", verts: ["Procurement & Essentials", "Printing & Visuals"] },
                { sector: "Educational Institutions", need: "Academic events and campus stationery", verts: ["Event Infrastructure", "Procurement & Essentials"] },
                { sector: "Government & Public Sector", need: "Compliant supplies and event structures", verts: ["Procurement & Essentials", "Event Infrastructure"] },
                { sector: "Healthcare Organisations", need: "Hygiene supplies and facility signage", verts: ["Procurement & Essentials", "Printing & Visuals"] },
                { sector: "Events & Exhibitions", need: "Stalls, arches, backdrops, queue systems", verts: ["Event Infrastructure", "Branding & Merchandise"] },
              ].map((row) => (
                <li
                  key={row.sector}
                  className="grid gap-2 px-5 py-4 text-sm transition-colors hover:bg-[#F7F9F5] md:grid-cols-12 md:items-center md:gap-4 md:px-6"
                >
                  <span className="font-fraunces text-[15px] font-semibold text-ink md:col-span-4">
                    {row.sector}
                  </span>
                  <span className="text-muted md:col-span-4">{row.need}</span>
                  <span className="flex flex-wrap gap-1.5 md:col-span-4">
                    {row.verts.map((v) => (
                      <span
                        key={v}
                        className="rounded-md bg-[#EEF2EB] px-2.5 py-1 text-xs font-semibold text-[#3D543A]"
                      >
                        {v}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-muted">
            Browse the{" "}
            <Link href="/solutions" className="font-semibold text-[#3D543A] underline-offset-4 hover:underline">
              full solutions hub
            </Link>{" "}
            to see all {solutions.length} verticals.
          </p>
        </div>
      </section>

      <CTASection
        title="Tell us about your organisation and timeline"
        description="We will suggest the right mix of verticals and share an itemised quote."
      />
    </>
  );
}
