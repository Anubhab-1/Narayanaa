import Link from "next/link";
import { ArrowUpRight, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { solutions } from "@/lib/solutions";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-canvas">
      {/* Subtle brand gradient top rule */}
      <div
        className="h-[3px] w-full bg-gradient-to-r from-brand via-accent to-brand-dark"
        aria-hidden="true"
      />
      <div className="shell relative py-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Col 1 */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-canvas/70">
              {site.descriptor}. {site.slogan}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-canvas/15 bg-canvas/[0.06] px-3.5 py-1.5 font-mono text-[11.5px] font-semibold text-canvas/90 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              GSTIN {site.gstin}
            </div>
            <div className="mt-5 flex gap-2">
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Narayanaa Enterprise on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-canvas/15 text-canvas/80 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Facebook className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Narayanaa Enterprise on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-canvas/15 text-canvas/80 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] text-canvas/50">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2.5">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="inline-block text-sm text-canvas/80 transition hover:translate-x-1 hover:text-accent"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] text-canvas/50">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "About Us", href: "/about" },
                { label: "Why Narayanaa", href: "/why-us" },
                { label: "Industries", href: "/industries" },
                { label: "Work & Case Studies", href: "/work" },
                { label: "Contact & RFQ", href: "/contact" },
                { label: "Compliance & GST", href: "/compliance" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-sm text-canvas/80 transition hover:translate-x-1 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] text-canvas/50">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-canvas/80">
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-start gap-2.5 transition hover:text-accent"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="font-mono font-semibold text-canvas">{site.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="inline-flex items-start gap-2.5 break-all transition hover:text-accent"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.country}
                </span>
              </li>
              <li className="text-canvas/55">
                Facebook &amp; LinkedIn: {site.socialHandle}
              </li>
            </ul>
            <Link
              href="/contact"
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-canvas"
            >
              <span>Request a Quote</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-canvas/12 pt-5 text-xs text-canvas/55 sm:flex-row sm:items-center sm:justify-between sm:pr-44">
          <p>© {year} Narayanaa Enterprise. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="rounded transition hover:text-accent">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="rounded transition hover:text-accent">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/compliance" className="rounded transition hover:text-accent">
                Compliance
              </Link>
            </li>
            <li>
              <Link href="/admin" className="rounded transition hover:text-accent">
                Admin Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
