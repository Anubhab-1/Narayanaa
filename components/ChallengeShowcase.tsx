"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";

type Challenge = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  breakdown: string;
  resolution: string;
};

const badges = [
  { risk: "Missed Day-One", solved: "Kitted & ready" },
  { risk: "Venue scramble", solved: "On-ground setup" },
  { risk: "Ops standstill", solved: "Auto-replenished" },
];

export default function ChallengeShowcase({
  challenges,
  valuePillars,
}: {
  challenges: Challenge[];
  valuePillars: string[];
}) {
  const [mode, setMode] = useState<"both" | "chaos" | "solved">("solved");

  return (
    <div className="mt-10">
      {/* Interactive mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Compare vendor chaos versus Narayanaa Enterprise"
          className="inline-flex rounded-full border border-white/15 bg-white/[0.06] p-1 shadow-sm backdrop-blur-xl"
        >
          {[
            { key: "chaos", label: "5 Separate Vendors" },
            { key: "solved", label: "1 Partner: Narayanaa" },
          ].map((tab) => {
            const active = mode === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.key as "chaos" | "solved")}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition duration-200 sm:text-sm ${
                  active
                    ? tab.key === "solved"
                      ? "bg-canvas text-ink shadow-sm"
                      : "bg-brand text-white shadow-sm"
                    : "text-canvas/70 hover:text-canvas"
                }`}
              >
                {tab.key === "chaos" ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${active ? "text-brand-dark" : ""}`}
                    aria-hidden="true"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-canvas/65">
          <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          3 real-world crunch scenarios
        </p>
      </div>

      {/* Scenario cards */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {challenges.map((c, i) => {
          const isSolved = mode === "solved";
          const meta = badges[i] ?? { risk: "Delayed", solved: "Handled" };
          return (
            <article
              key={c.id}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 sm:backdrop-blur-md ${
                isSolved
                  ? "border-white/[0.14] bg-white/[0.08] shadow-[0_18px_48px_-24px_rgba(0,0,0,0.65)] hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.1] sm:bg-white/[0.06]"
                  : "border-brand/35 bg-brand/[0.11] shadow-[0_18px_48px_-24px_rgba(235,101,52,0.3)] sm:bg-brand/[0.09]"
              }`}
            >
              {/* Scenario photo header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 31vw"
                  className={`img-zoom object-cover transition-[transform,filter] duration-500 ${
                    isSolved ? "grayscale-0" : "grayscale-[65%] brightness-90"
                  }`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-accent backdrop-blur-sm">
                    SCENARIO {c.id}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] shadow-sm backdrop-blur-sm transition-colors ${
                      isSolved
                        ? "bg-emerald-50/95 text-emerald-800 border border-emerald-200/80"
                        : "bg-brand-soft/95 text-brand-dark border border-brand-dark/25"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSolved ? "bg-emerald-600" : "bg-brand-dark"
                      }`}
                      aria-hidden="true"
                    />
                    {isSolved ? meta.solved : meta.risk}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-lg font-extrabold leading-snug text-canvas">{c.title}</h3>

              {/* Problem block */}
              <div
                className={`mt-4 rounded-xl border p-3.5 text-sm leading-relaxed transition-all duration-300 ${
                  isSolved
                    ? "border-white/10 bg-white/[0.04] text-canvas/65"
                    : "border-brand/40 bg-white/[0.1] text-canvas shadow-sm"
                }`}
              >
                <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-canvas/55">
                  Without us
                </p>
                {c.breakdown}
              </div>

              {/* Resolution block */}
              <div
                className={`mt-3 flex-1 rounded-xl border-l-[3px] p-4 transition-all duration-300 ${
                  isSolved
                    ? "border-accent bg-white/[0.09] text-canvas shadow-sm"
                    : "border-white/15 bg-white/[0.03] text-canvas/50"
                }`}
              >
                <p
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                    isSolved ? "text-accent" : "text-canvas/45"
                  }`}
                >
                  With Narayanaa
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed">
                  {c.resolution}
                </p>
              </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Frosted dark resolution banner */}
      <div className="glass-dark relative mt-6 overflow-hidden rounded-[28px] p-7 text-canvas sm:p-10">
        <div
          className="grid-lines-light pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-canvas/15 bg-canvas/5 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-accent">
              <span>5 FRAGMENTED VENDORS</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-canvas">1 ACCOUNTABLE TEAM</span>
            </div>

            <p className="mt-5 font-display text-2xl font-bold leading-snug tracking-[-0.02em] sm:text-[1.95rem]">
              Every delay creates stress.{" "}
              <span className="font-serif font-normal italic text-accent">
                Every business needs one partner it can trust.
              </span>
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {valuePillars.map((v) => (
                <li
                  key={v}
                  className="rounded-full border border-canvas/15 bg-canvas/[0.06] px-3.5 py-1.5 text-xs font-semibold text-canvas/90"
                >
                  {v}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Link href="/contact" className="btn-primary group w-full lg:w-auto">
              <span>Fix Your Supply Timeline</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <p className="font-mono text-[11px] text-canvas/55">
              Fast-track onboarding &amp; event support
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
