import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Facebook,
  FileUp,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import FAQ from "@/components/FAQ";
import RFQForm from "@/components/RFQForm";
import Reveal from "@/components/Reveal";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & RFQ Portal | Request a B2B Quote",
  description:
    "Request a custom B2B quotation from Narayanaa Enterprise. Upload your BOQ in PDF, XLSX or DOCX. Call +91 9007963607 or email info.narayanaa@gmail.com. GSTIN 19BIDPC1850J1ZE.",
  alternates: { canonical: "/contact" },
};

type Props = {
  searchParams: Promise<{ service?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const { service } = await searchParams;

  return (
    <>
      {/* Concierge Desk Hero — Soft Coral-Blush & Warm Ivory + Instrument Serif + Quick-Action Bar */}
      <section
        className="relative overflow-hidden border-b border-[#EFE0D6]"
        style={{
          background:
            "radial-gradient(ellipse 65% 75% at 88% 12%, rgba(235, 101, 52, 0.14) 0%, transparent 65%), radial-gradient(ellipse 50% 65% at 10% 95%, rgba(227, 178, 60, 0.15) 0%, transparent 65%), linear-gradient(155deg, #fff6f0 0%, #fdfffc 52%, #f9f2e7 100%)",
        }}
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal immediate className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-dark">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" aria-hidden="true" />
                Concierge RFQ Desk
              </p>
              <h1 className="mt-3.5 text-[2.25rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.7rem]">
                Let&apos;s price your{" "}
                <span className="font-serif font-normal italic text-brand-dark">
                  next project.
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
                Upload a BOQ spreadsheet, attach brand guidelines, or simply call us. You
                get one structured, itemised quotation from a single account owner.
              </p>
            </Reveal>

            {/* 3 quick-channel chips inside the hero */}
            <Reveal immediate delay={90} className="lg:col-span-5">
              <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                <a
                  href={site.phoneHref}
                  className="group flex items-center gap-3 rounded-2xl border border-[#ECD8CB] bg-white/95 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-dark/40"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark transition group-hover:bg-brand group-hover:text-white">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      Direct Call / WhatsApp
                    </span>
                    <span className="block font-mono text-sm font-bold text-ink">
                      {site.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={site.emailHref}
                  className="group flex items-center gap-3 rounded-2xl border border-[#ECD8CB] bg-white/95 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-dark/40"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark transition group-hover:bg-brand group-hover:text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      Send Requirements
                    </span>
                    <span className="block truncate text-sm font-bold text-ink">
                      {site.email}
                    </span>
                  </span>
                </a>
                <a
                  href="#rfq-section"
                  className="group flex items-center gap-3 rounded-2xl border border-[#ECD8CB] bg-white/95 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-dark/40"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark transition group-hover:bg-brand group-hover:text-white">
                    <FileUp className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      BOQ Upload Ready
                    </span>
                    <span className="block text-sm font-bold text-ink">
                      PDF, XLSX or DOCX · 15 MB
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="rfq-section" className="surface-champagne scroll-mt-24 py-10 sm:py-12 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <RFQForm defaultService={service ?? ""} />
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={100}>
              <aside className="flex h-full flex-col gap-6 lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-[28px] bg-ink p-6 text-canvas sm:p-7">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand via-accent to-brand-dark"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                      Direct Contact
                    </p>
                    <h2 className="mt-3 font-serif text-2xl italic leading-snug">
                      Prefer to talk? Reach our team directly.
                    </h2>

                    <ul className="mt-6 space-y-5 text-sm">
                      <li>
                        <a href={site.phoneHref} className="group flex items-start gap-3">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-canvas/10 text-accent">
                            <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-xs text-canvas/60">Call / WhatsApp</span>
                            <span className="mt-0.5 block font-mono text-base font-bold text-canvas group-hover:text-accent">
                              {site.phone}
                            </span>
                          </span>
                        </a>
                      </li>
                      <li>
                        <a href={site.emailHref} className="group flex items-start gap-3">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-canvas/10 text-accent">
                            <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-xs text-canvas/60">Email</span>
                            <span className="mt-0.5 block break-all font-bold text-canvas group-hover:text-accent">
                              {site.email}
                            </span>
                          </span>
                        </a>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-canvas/10 text-accent">
                          <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-xs text-canvas/60">Operations facility</span>
                          <span className="mt-0.5 block leading-relaxed text-canvas/90">
                            {site.address.line1}, {site.address.line2}, {site.address.country}
                          </span>
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-canvas/10 text-accent">
                          <Clock className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-xs text-canvas/60">Service area</span>
                          <span className="mt-0.5 block leading-relaxed text-canvas/90">
                            On-ground in West Bengal. Courier and freight dispatch across India.
                          </span>
                        </span>
                      </li>
                    </ul>

                    <div className="mt-6 flex gap-2 border-t border-canvas/12 pt-5">
                      <a
                        href={site.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Narayanaa Enterprise on Facebook"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-canvas/15 text-canvas/80 transition hover:border-accent hover:text-accent"
                      >
                        <Facebook className="h-[18px] w-[18px]" aria-hidden="true" />
                      </a>
                      <a
                        href={site.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Narayanaa Enterprise on LinkedIn"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-canvas/15 text-canvas/80 transition hover:border-accent hover:text-accent"
                      >
                        <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
                      </a>
                      <span className="ml-2 self-center text-xs text-canvas/60">
                        {site.socialHandle}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="glass-light rounded-[28px] p-6">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-brand-dark" aria-hidden="true" />
                    <h2 className="text-sm font-extrabold text-ink">Billing &amp; verification</h2>
                  </div>
                  <dl className="mt-4 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Legal name</dt>
                      <dd className="font-semibold text-ink">Narayanaa Enterprise</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">GSTIN</dt>
                      <dd className="font-mono text-[13px] font-bold text-ink whitespace-nowrap">
                        {site.gstin}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Invoicing</dt>
                      <dd className="font-semibold text-ink">GST tax invoice</dd>
                    </div>
                  </dl>
                  <Link
                    href="/compliance"
                    className="mt-4 inline-flex text-sm font-semibold text-brand-dark underline-offset-4 hover:underline"
                  >
                    View compliance &amp; vendor documents
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="surface-mineral relative overflow-hidden border-t border-ink/[0.08] py-12 sm:py-14">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p className="eyebrow">Before You Submit</p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.02em] text-ink">
              Questions buyers ask before the first quote
            </h2>
          </Reveal>
          <Reveal delay={60} className="mt-8">
            <FAQ items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
