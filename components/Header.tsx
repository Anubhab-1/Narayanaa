"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import Logo from "@/components/Logo";
import { solutions, type Solution } from "@/lib/solutions";
import { nav, secondaryNav, site } from "@/lib/site";

const menuThumbs: Record<Solution["visual"], string> = {
  branding: "/images/branding-merchandise.jpg",
  printing: "/images/printing-visuals.jpg",
  procurement: "/images/procurement-essentials.jpg",
  events: "/images/event-infrastructure.jpg",
};

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<"solutions" | "about" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopMenu(null);
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        const nextScrolled = y > 48;
        setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const p = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${p})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const openMenu = (menu: "solutions" | "about") => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDesktopMenu(menu);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDesktopMenu(null), 130);
  };

  const linkClass = (href: string) =>
    `relative rounded-lg px-3 py-2 text-sm font-semibold transition duration-200 ${
      isActive(href)
        ? "bg-brand-soft/80 text-brand-dark"
        : "text-ink/80 hover:bg-ink/[0.04] hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50">
      {/* Scroll-aware micro bar */}
      <div
        className={`hidden overflow-hidden bg-ink text-canvas/85 transition-all duration-300 ease-out md:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-9 opacity-100"
        }`}
      >
        <div className="shell flex h-9 items-center justify-between gap-6 text-xs">
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold tracking-tight whitespace-nowrap">
              GSTIN {site.gstin}
            </span>
            <span className="text-canvas/35" aria-hidden="true">
              •
            </span>
            <span className="hidden items-center gap-1 lg:inline-flex">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Sonarpur, West Bengal
            </span>
          </p>
          <p className="flex items-center gap-5">
            <a
              href={site.emailHref}
              className="inline-flex items-center gap-1.5 rounded transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-1.5 rounded font-semibold text-white transition hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {site.phone}
            </a>
          </p>
        </div>
      </div>

      {/* Main sticky bar */}
      <div
        className={`relative border-b border-line backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "bg-canvas/[0.98] shadow-[0_6px_24px_-16px_rgba(24,24,23,0.22)]"
            : "bg-canvas/85 supports-[backdrop-filter]:bg-canvas/75"
        }`}
      >
        <div
          className={`shell flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-16 lg:h-[72px]"
          }`}
        >
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={linkClass("/")}
              aria-current={pathname === "/" ? "page" : undefined}
            >
              Home
            </Link>

            {/* Solutions mega-menu with photo thumbnails */}
            <div
              className="relative"
              onMouseEnter={() => openMenu("solutions")}
              onMouseLeave={scheduleClose}
              onKeyDown={(e) => {
                if (e.key === "Escape") setDesktopMenu(null);
              }}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition duration-200 ${
                  pathname.startsWith("/solutions")
                    ? "bg-brand-soft/80 text-brand-dark"
                    : "text-ink/80 hover:bg-ink/[0.04] hover:text-ink"
                }`}
                aria-expanded={desktopMenu === "solutions"}
                aria-haspopup="true"
                aria-controls="solutions-menu"
                onClick={() =>
                  setDesktopMenu((m) => (m === "solutions" ? null : "solutions"))
                }
              >
                Solutions
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopMenu === "solutions" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {desktopMenu === "solutions" && (
                <div className="dropdown-enter absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3">
                  <div
                    id="solutions-menu"
                    className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-white p-3 shadow-lift"
                  >
                    {solutions.map((s, i) => (
                      <Link
                        key={s.slug}
                        href={`/solutions/${s.slug}`}
                        onClick={() => setDesktopMenu(null)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition duration-200 hover:bg-canvas focus-visible:bg-canvas"
                      >
                        <span className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-ink">
                          <Image
                            src={menuThumbs[s.visual]}
                            alt={s.navLabel}
                            fill
                            sizes="64px"
                            className="img-zoom object-cover"
                          />
                        </span>
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark">
                            0{i + 1} · {s.eyebrow}
                          </span>
                          <span className="text-sm font-bold leading-snug text-ink group-hover:text-brand-dark">
                            {s.navLabel}
                          </span>
                          <span className="line-clamp-1 text-xs text-muted">
                            {s.subtitle}
                          </span>
                        </span>
                      </Link>
                    ))}
                    <Link
                      href="/solutions"
                      onClick={() => setDesktopMenu(null)}
                      className="col-span-2 mt-1 flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-canvas transition hover:bg-ink/90"
                    >
                      <span>Explore all 4 integrated verticals</span>
                      <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {nav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={linkClass(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}

            {/* About dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenu("about")}
              onMouseLeave={scheduleClose}
              onKeyDown={(e) => {
                if (e.key === "Escape") setDesktopMenu(null);
              }}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition duration-200 ${
                  isActive("/about") || isActive("/why-us") || isActive("/compliance")
                    ? "bg-brand-soft/80 text-brand-dark"
                    : "text-ink/80 hover:bg-ink/[0.04] hover:text-ink"
                }`}
                aria-expanded={desktopMenu === "about"}
                aria-haspopup="true"
                aria-controls="about-menu"
                onClick={() => setDesktopMenu((m) => (m === "about" ? null : "about"))}
              >
                Company
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    desktopMenu === "about" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {desktopMenu === "about" && (
                <div className="dropdown-enter absolute right-0 top-full w-64 pt-3">
                  <div
                    id="about-menu"
                    className="flex flex-col rounded-2xl border border-line bg-white p-2 shadow-lift"
                  >
                    {[...secondaryNav, { label: "Compliance & GST", href: "/compliance" }].map(
                      (item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDesktopMenu(null)}
                          className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink/85 transition hover:bg-canvas hover:text-brand-dark"
                        >
                          {item.label}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink transition hover:border-ink/30 lg:hidden"
              aria-label={`Call Narayanaa Enterprise at ${site.phone}`}
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="btn-primary group hidden min-h-[44px] px-4 py-2.5 sm:inline-flex"
            >
              <span>Request a Quote</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink transition hover:border-ink/30 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Razor-thin scroll progress bar */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden bg-transparent"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-gradient-to-r from-brand via-accent to-brand-dark"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          mobileOpen ? "" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/45 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-canvas shadow-lift transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Logo />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink transition hover:border-ink/30"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 py-5">
            <Link
              href="/"
              className={`rounded-xl px-3 py-3 text-base font-semibold ${
                pathname === "/" ? "bg-brand-soft text-brand-dark" : "text-ink"
              }`}
            >
              Home
            </Link>

            <p className="mt-4 px-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
              Solutions
            </p>
            {solutions.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className={`rounded-xl px-3 py-3 text-[15px] font-semibold ${
                  pathname === `/solutions/${s.slug}`
                    ? "bg-brand-soft text-brand-dark"
                    : "text-ink"
                }`}
              >
                {s.navLabel}
              </Link>
            ))}
            <Link
              href="/solutions"
              className="rounded-xl px-3 py-3 text-[15px] font-semibold text-ink"
            >
              All Solutions
            </Link>

            <p className="mt-4 px-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
              Company
            </p>
            {[
              { label: "Industries", href: "/industries" },
              { label: "Work / Case Studies", href: "/work" },
              { label: "About Us", href: "/about" },
              { label: "Why Narayanaa", href: "/why-us" },
              { label: "Compliance & GST", href: "/compliance" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3 py-3 text-[15px] font-semibold ${
                  isActive(item.href) ? "bg-brand-soft text-brand-dark" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-line px-5 py-5">
            <Link href="/contact" className="btn-primary w-full">
              Request a Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-ink"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phone}
              </a>
              <a href={site.emailHref} className="inline-flex items-center gap-2 break-all">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
