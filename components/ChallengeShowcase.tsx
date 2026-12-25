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
          className="inline-flex rounded-full border border-line bg-white p-1 shadow-sm"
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
                      ? "bg-ink text-canvas shadow-sm"
                      : "bg-brand-soft text-brand-dark shadow-sm"
                    : "text-muted hover:text-ink"
                }`}
              >
                {tab.key === "chaos" ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${active ? "text-accent" : ""}`}
                    aria-hidden="true"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          <Clock className="h-3.5 w-3.5 text-brand-dark" aria-hidden="true" />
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
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
                isSolved
                  ? "border-line bg-white shadow-card hover:-translate-y-1 hover:border-brand-dark/35 hover:shadow-lift"
                  : "border-brand-dark/25 bg-[#FDF7F4] shadow-sm"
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
              <h3 className="text-lg font-extrabold leading-snug text-ink">{c.title}</h3>

              {/* Problem block */}
              <div
                className={`mt-4 rounded-xl border p-3.5 text-sm leading-relaxed transition-all duration-300 ${
                  isSolved
                    ? "border-line/70 bg-canvas/80 text-muted/85"
                    : "border-brand-dark/30 bg-white text-ink shadow-sm"
                }`}
              >
                <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  Without us
                </p>
                {c.breakdown}
              </div>

              {/* Resolution block */}
              <div
                className={`mt-3 flex-1 rounded-xl border-l-[3px] p-4 transition-all duration-300 ${
                  isSolved
                    ? "border-brand bg-ink text-canvas shadow-sm"
                    : "border-ink/15 bg-canvas text-muted opacity-65"
                }`}
              >
                <p
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                    isSolved ? "text-accent" : "text-muted"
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

      {/* Editorial dark resolution banner */}
      <div className="relative mt-6 overflow-hidden rounded-[28px] bg-ink p-7 text-canvas shadow-lift sm:p-10">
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
