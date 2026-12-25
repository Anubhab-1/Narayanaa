"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

type Item = { q: string; a: string };

export default function FAQ({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink/[0.08] overflow-hidden rounded-[24px] border border-white/80 bg-white/70 shadow-[0_14px_40px_-20px_rgba(24,24,23,0.16)] backdrop-blur-xl">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={`relative border-l-[3px] transition-colors duration-300 ${
              isOpen ? "border-l-brand bg-white/85" : "border-l-transparent bg-transparent"
            }`}
          >
            <h3>
              <button
                type="button"
                id={`faq-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-canvas/70 sm:px-6"
              >
                <span className="flex gap-3.5 text-[15px] font-bold leading-snug text-ink sm:text-base">
                  <span
                    className={`mt-0.5 font-mono text-[11px] font-bold transition-colors ${
                      isOpen ? "text-brand-dark" : "text-muted/70"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.q}
                </span>
                <span
                  className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-brand-dark bg-brand-dark text-white shadow-sm"
                      : "border-line bg-white text-ink hover:border-ink/30"
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            {/* Smooth CSS grid-row accordion expansion */}
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl px-5 pb-5 text-[15px] leading-relaxed text-muted sm:px-6 sm:pl-[3.6rem]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
