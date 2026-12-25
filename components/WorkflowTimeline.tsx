"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  CheckCheck,
  FileSpreadsheet,
  RefreshCw,
  Truck,
} from "lucide-react";

type Phase = {
  step: string;
  title: string;
  description: string;
};

const stepMeta = [
  { icon: FileSpreadsheet, owner: "You → Our Team", outcome: "Clear scope & specs locked" },
  { icon: Calculator, owner: "Our Sourcing Desk", outcome: "GST-itemised tiered quote" },
  { icon: CheckCheck, owner: "Joint Sign-Off", outcome: "Zero mismatch guarantee" },
  { icon: Truck, owner: "QC & Logistics", outcome: "Office or venue delivery" },
  { icon: RefreshCw, owner: "Account Manager", outcome: "Scheduled replenishment" },
];

export default function WorkflowTimeline({ phases }: { phases: Phase[] }) {
  const [active, setActive] = useState(0);
  const progressPct = phases.length > 1 ? (active / (phases.length - 1)) * 100 : 100;

  return (
    <div className="mt-8">
      {/* Desktop connected progress rail — dots centered cleanly above each card */}
      <div className="relative mb-5 hidden lg:block" aria-hidden="true">
        <div className="mx-[10%] relative">
          <div className="h-[2px] w-full rounded-full bg-line" />
          <div
            className="absolute left-0 top-0 h-[2px] rounded-full bg-gradient-to-r from-brand via-accent to-brand-dark transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="relative -mt-[7px] grid grid-cols-5">
          {phases.map((p, i) => {
            const reached = i <= active;
            const current = i === active;
            return (
              <div key={p.step} className="flex justify-center">
                <span
                  className={`h-3 w-3 rounded-full border-2 transition-all duration-300 ${
                    current
                      ? "scale-125 border-brand-dark bg-brand shadow-[0_0_0_5px_rgba(235,101,52,0.18)]"
                      : reached
                        ? "border-brand-dark bg-brand"
                        : "border-ink/25 bg-canvas"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* 5 balanced interactive step cards */}
      <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-5 lg:gap-3.5">
        {phases.map((p, i) => {
          const isActive = active === i;
          const isReached = i <= active;
          const meta = stepMeta[i] ?? stepMeta[0];
          const Icon = meta.icon;
          return (
            <li key={p.step} className="h-full">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-current={isActive ? "step" : undefined}
                className={`group flex h-full w-full flex-col rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-300 xl:p-5 ${
                  isActive
                    ? "-translate-y-1 border-brand-dark/45 bg-white/90 shadow-lift"
                    : "border-white/80 bg-white/60 shadow-card hover:-translate-y-0.5 hover:border-ink/20 hover:bg-white/85"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-brand-dark text-white shadow-sm"
                        : isReached
                          ? "bg-ink text-accent"
                          : "bg-brand-soft text-brand-dark"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-muted">
                    STEP {p.step}
                  </span>
                </div>

                <h3 className="mt-4 text-[14.5px] font-extrabold leading-snug text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-[12.5px] leading-[1.58] text-muted">
                  {p.description}
                </p>

                <div
                  className={`mt-4 border-t pt-2.5 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? "border-brand-dark/20 text-brand-dark"
                      : "border-line text-ink/70"
                  }`}
                >
                  {meta.owner}
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Actionable live checkpoint bar */}
      <div className="glass-light mt-4 flex flex-col gap-3 rounded-2xl px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
          <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-accent">
            {phases[active]?.step} / 0{phases.length}
          </span>
          <span className="font-bold text-ink">{phases[active]?.title}</span>
          <span className="hidden text-muted sm:inline">·</span>
          <span className="font-mono text-[11px] font-semibold text-brand-dark">
            {stepMeta[active]?.outcome}
          </span>
        </div>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink transition hover:text-brand-dark"
        >
          <span>Start with Step 01</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
