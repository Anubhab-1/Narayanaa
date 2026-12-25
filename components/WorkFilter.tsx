"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";

type CaseStudy = {
  id: string;
  title: string;
  sector: string;
  tags: string[];
  challenge: string;
  solution: string;
  image?: string;
  reserved?: boolean;
};

const filters = ["All", "Branding", "Printing", "Procurement", "Events"] as const;

export default function WorkFilter({
  cases,
  dark = false,
}: {
  cases: CaseStudy[];
  dark?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible = cases.filter((c) => filter === "All" || c.tags.includes(filter));

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter case studies by service"
          className="flex flex-wrap gap-2"
        >
          {filters.map((f) => {
            const count =
              f === "All" ? cases.length : cases.filter((c) => c.tags.includes(f)).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`min-h-[42px] rounded-full border px-4 py-1.5 text-sm font-semibold backdrop-blur-md transition duration-200 ${
                  dark
                    ? active
                      ? "border-accent bg-accent text-ink shadow-sm"
                      : "border-white/15 bg-white/[0.06] text-canvas/80 hover:border-white/35 hover:text-canvas"
                    : active
                      ? "border-ink bg-ink text-canvas shadow-sm"
                      : "border-line bg-white text-muted hover:border-ink/30 hover:text-ink"
                }`}
              >
                {f}
                <span className="ml-1.5 font-mono text-xs opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <p
          className={`inline-flex items-center gap-2 text-xs ${
            dark ? "text-canvas/65" : "text-muted"
          }`}
        >
          <Info
            className={`h-3.5 w-3.5 shrink-0 ${dark ? "text-accent" : "text-brand-dark"}`}
            aria-hidden="true"
          />
          <span>Client logos &amp; metrics added only after written sign-off.</span>
        </p>
      </div>

      <div key={filter} className="tab-panel-active mt-6 grid gap-5 md:grid-cols-2">
        {visible.map((c, idx) => (
          <article
            key={c.id}
            className={`group relative flex flex-col overflow-hidden rounded-[24px] border transition-all duration-300 hover:-translate-y-1 sm:backdrop-blur-md ${
              dark
                ? "border-white/[0.14] bg-white/[0.08] shadow-[0_18px_48px_-24px_rgba(0,0,0,0.65)] hover:border-accent/40 hover:bg-white/[0.1] sm:bg-white/[0.06]"
                : "border-line bg-white shadow-card hover:border-brand-dark/30 hover:shadow-lift"
            }`}
          >
            {c.image && (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="img-zoom object-cover grayscale-[22%] transition-[transform,filter] duration-700 group-hover:grayscale-0"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/10"
                  aria-hidden="true"
                />
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink shadow-sm backdrop-blur-sm">
                    {c.sector}
                  </span>
                  <span className="rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-bold text-accent backdrop-blur-sm">
                    CASE 0{idx + 1}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-brand px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white shadow-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3
                className={`text-xl font-extrabold leading-snug tracking-[-0.015em] transition-colors ${
                  dark
                    ? "text-canvas group-hover:text-accent"
                    : "text-ink group-hover:text-brand-dark"
                }`}
              >
                {c.title}
              </h3>

              <dl
                className={`mt-4 grid flex-1 gap-4 border-t pt-4 text-sm sm:grid-cols-2 ${
                  dark ? "border-white/10" : "border-line"
                }`}
              >
                <div>
                  <dt
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                      dark ? "text-canvas/55" : "text-muted"
                    }`}
                  >
                    Challenge
                  </dt>
                  <dd className={`mt-1.5 leading-relaxed ${dark ? "text-canvas/75" : "text-ink/80"}`}>
                    {c.challenge}
                  </dd>
                </div>
                <div className={`sm:border-l sm:pl-4 ${dark ? "sm:border-white/10" : "sm:border-line"}`}>
                  <dt
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                      dark ? "text-accent" : "text-brand-dark"
                    }`}
                  >
                    Delivered
                  </dt>
                  <dd className={`mt-1.5 font-medium leading-relaxed ${dark ? "text-canvas" : "text-ink"}`}>
                    {c.solution}
                  </dd>
                </div>
              </dl>

              <Link
                href="/contact"
                className={`mt-5 flex items-center justify-between border-t pt-4 text-xs font-bold transition ${
                  dark
                    ? "border-white/10 text-canvas group-hover:text-accent"
                    : "border-line text-ink group-hover:text-brand-dark"
                }`}
              >
                <span>Request a similar brief</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    dark ? "text-accent" : "text-brand-dark"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
