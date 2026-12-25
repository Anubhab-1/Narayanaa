"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  /** Render immediately visible without waiting for scroll intersection (use for above-the-fold hero content). */
  immediate?: boolean;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  id,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    // Immediately reveal elements already within or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      el.classList.add("is-visible");
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "120px 0px 0px 0px", threshold: 0.01 }
    );

    observer.observe(el);

    // Safety fallback: never leave elements permanently stuck invisible after fast scroll
    const handleScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight + 160) {
        el.classList.add("is-visible");
        observer.unobserve(el);
        window.removeEventListener("scroll", handleScroll);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [immediate]);

  return (
    <div
      ref={ref}
      id={id}
      className={`${immediate ? "reveal-now" : "reveal"} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms`, animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
