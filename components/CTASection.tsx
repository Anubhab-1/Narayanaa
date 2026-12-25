import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export default function CTASection({
  title = "Ready to replace five vendors with one accountable partner?",
  description = "Share your BOQ, branding guidelines or event specs. Get a clear, itemised quote with real timelines.",
  primaryLabel = "Request a Custom Quote",
  primaryHref = "/contact",
  showQuote = false,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  showQuote?: boolean;
}) {
  return (
    <section className="shell pb-14 pt-6 sm:pb-16 lg:pb-20">
      <Reveal>
        <div className="surface-obsidian relative overflow-hidden rounded-[32px] border border-white/10 px-6 py-10 text-canvas shadow-[0_28px_72px_-28px_rgba(24,24,23,0.55)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div
            className="grid-lines-light pointer-events-none absolute inset-0 opacity-45"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 hidden h-72 w-72 rounded-full bg-brand/25 blur-3xl sm:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 hidden h-72 w-72 rounded-full bg-accent/20 blur-3xl sm:block"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                Single-Point Coordination
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-canvas sm:text-4xl lg:text-[2.7rem]">
                {title}
              </h2>
              <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-canvas/75">
                {description}
              </p>
              {showQuote ? (
                <p className="mt-5 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3.5 font-serif text-xl italic leading-snug text-canvas/90 backdrop-blur-md">
                  &ldquo;Behind every strong brand, every smooth operation, and every
                  well-executed experience, there is a reliable partner.&rdquo;
                </p>
              ) : null}
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                href={primaryHref}
                className="btn-primary group w-full sm:w-auto lg:w-full lg:max-w-xs"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-5 py-3 font-mono text-sm font-semibold text-canvas backdrop-blur-md transition hover:border-accent/60 hover:bg-white/[0.14] hover:text-accent sm:w-auto lg:w-full lg:max-w-xs"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phone}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
