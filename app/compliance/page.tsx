import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, FileCheck2, Landmark, ReceiptText, ShieldCheck } from "lucide-react";
import CopyGstinButton from "@/components/CopyGstinButton";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compliance & GST | Vendor Onboarding & Billing Verification",
  description:
    "Verify Narayanaa Enterprise for vendor onboarding: GSTIN 19BIDPC1850J1ZE, billing details, tax invoicing, e-way bill support and the documents we provide to corporate vendors.",
  alternates: { canonical: "/compliance" },
};

const documents = [
  { title: "GST registration certificate", detail: `Registered under GSTIN ${site.gstin}`, icon: ShieldCheck },
  { title: "Formal tax invoice", detail: "GST-compliant invoice issued for every order", icon: ReceiptText },
  { title: "E-way bill support", detail: "Generated for eligible goods movements and dispatch", icon: Landmark },
  { title: "Vendor onboarding packet", detail: "PAN, bank details and standard vendor forms on request", icon: FileCheck2 },
];

export default function CompliancePage() {
  return (
    <>
      {/* Verified Vault Hero — Emerald-Cream & Brushed Gold + Fraunces + Interactive Trust Badge */}
      <section
        className="relative overflow-hidden border-b border-[#D6E0DC]"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 10% 20%, rgba(16, 110, 78, 0.09) 0%, transparent 65%), radial-gradient(ellipse 55% 65% at 92% 85%, rgba(227, 178, 60, 0.16) 0%, transparent 65%), linear-gradient(150deg, #f2f7f5 0%, #fcfcf9 55%, #faf4e6 100%)",
        }}
      >
        <div className="shell py-10 sm:py-12 lg:py-14">
          <Reveal immediate className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-emerald-50 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" aria-hidden="true" />
              Verified Tax &amp; Vendor Vault
            </p>
            <h1 className="mt-4 font-fraunces text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.55rem]">
              Compliance, GST &amp;{" "}
              <span className="italic text-emerald-900">vendor onboarding</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
              Verified legal, billing, and tax credentials ready for your vendor master,
              finance team, and procurement audit file.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-dark group">
                <span>Request Vendor Documents</span>
                <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
              <a href={site.emailHref} className="btn-secondary border-[#CBD7D2] bg-white/85">
                Email {site.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-mineral relative overflow-hidden py-12 sm:py-14 lg:py-16">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="shell relative grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Deep forest-obsidian Vault Credential Card with one-click Copy GSTIN */}
          <Reveal className="lg:col-span-5">
            <div
              className="relative h-full overflow-hidden rounded-[28px] p-7 text-canvas shadow-lift sm:p-9"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at 95% 0%, rgba(227, 178, 60, 0.16) 0%, transparent 60%), linear-gradient(155deg, #10241d 0%, #16211d 60%, #181817 100%)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald-400 via-accent to-emerald-400"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-accent">
                    Billing &amp; Registration
                  </p>
                  <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-fraunces text-2xl font-semibold leading-snug">
                  Narayanaa Enterprise
                </h2>
                <dl className="mt-6 space-y-4 text-sm">
                  <div className="rounded-2xl border border-canvas/12 bg-canvas/[0.05] p-4">
                    <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-canvas/55">
                      GSTIN (India)
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-xl font-bold tracking-wide text-accent whitespace-nowrap">
                        {site.gstin}
                      </span>
                      <CopyGstinButton value={site.gstin} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-canvas/55">Registered address</dt>
                    <dd className="mt-1 leading-relaxed text-canvas/90">
                      {site.address.line1}, {site.address.line2}, {site.address.country}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-canvas/55">Business email</dt>
                    <dd className="mt-1 break-all font-semibold">
                      <a href={site.emailHref} className="transition hover:text-accent">
                        {site.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-canvas/55">Phone</dt>
                    <dd className="mt-1 font-mono font-semibold">
                      <a href={site.phoneHref} className="transition hover:text-accent">
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-100/90">
                  Verify this GSTIN anytime on the government GST portal before releasing
                  a purchase order.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-800">
                What We Provide
              </p>
              <h2 className="mt-2.5 font-fraunces text-3xl font-semibold text-ink">
                Documents for your vendor master
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Share your onboarding checklist and we will return the completed packet
                with verified details.
              </p>
            </Reveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {documents.map((d, i) => (
                <Reveal key={d.title} delay={i * 65} className="h-full">
                  <article className="glass-light group h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-700/35 hover:bg-white/90 hover:shadow-lift">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 transition-colors group-hover:bg-emerald-900 group-hover:text-accent">
                      <d.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-fraunces text-base font-semibold text-ink">
                      {d.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{d.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={100}>
              <ul className="mt-6 grid gap-2.5 rounded-2xl border border-[#DCE4E0] bg-[#F5F9F7] p-5 text-sm sm:grid-cols-2">
                {[
                  "Formal tax invoice on every order",
                  "Written quotations with material specs",
                  "Standard purchase order workflows",
                  "Confidential handling of your BOQ",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2 text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" strokeWidth={3} aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="surface-sage border-t border-ink/[0.08] py-12 sm:py-14">
        <div className="shell">
          <h2 className="font-fraunces text-2xl font-semibold text-ink sm:text-3xl">
            Policies supporting your procurement review
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link href="/privacy-policy" className="glass-light group flex items-center justify-between gap-4 rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-lift">
              <span>
                <span className="block font-fraunces text-base font-semibold text-ink">Privacy Policy</span>
                <span className="mt-1 block text-sm text-muted">
                  How we handle contact details, BOQ files and confidential documents.
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-emerald-800 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
            <Link href="/terms-of-service" className="glass-light group flex items-center justify-between gap-4 rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-lift">
              <span>
                <span className="block font-fraunces text-base font-semibold text-ink">Terms of Service</span>
                <span className="mt-1 block text-sm text-muted">
                  Quote validity, delivery timelines, approvals, invoicing and claims.
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-emerald-800 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-12 sm:pt-14">
        <CTASection
          title="Need our vendor onboarding packet?"
          description="Send your checklist to our team. We will return the documents and confirm our GST details in writing."
          primaryLabel="Request Documents"
        />
      </div>
    </>
  );
}
