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
    <section className="shell pb-14 sm:pb-16 lg:pb-20">
      <Reveal>
        <div
          className="relative overflow-hidden rounded-[32px] border border-[#E6DACB] px-6 py-10 text-ink shadow-lift sm:px-10 sm:py-12 lg:px-14 lg:py-14"
          style={{
            background:
              "radial-gradient(ellipse 65% 70% at 92% 15%, rgba(235, 101, 52, 0.16) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 8% 92%, rgba(227, 178, 60, 0.22) 0%, transparent 65%), linear-gradient(135deg, #fbf7f0 0%, #f5eee2 100%)",
          }}
        >
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow">Single-Point Coordination</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.7rem]">
                {title}
              </h2>
              <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-muted">
                {description}
              </p>
              {showQuote ? (
                <p className="mt-5 max-w-2xl border-l-[3px] border-brand pl-4 font-serif text-xl italic leading-snug text-ink/85">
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
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-ink/20 bg-white/80 px-5 py-3 font-mono text-sm font-semibold text-ink transition hover:border-brand-dark/50 hover:bg-white hover:text-brand-dark sm:w-auto lg:w-full lg:max-w-xs"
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
