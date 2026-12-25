"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: string;
  className?: string;
};

/**
 * Animates numeric values (e.g. "4", "100%", "6+") smoothly when entering the viewport.
 * Non-numeric labels (e.g. "Fast") render in italic serif for deliberate typographic contrast.
 */
export default function MetricCounter({ value, className = "" }: Props) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(target !== null ? 0 : null);
  const started = useRef(false);

  useEffect(() => {
    if (target === null) return;
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const startAnimation = () => {
      if (started.current) return;
      started.current = true;
      const duration = 900;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setDisplay(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60) {
      startAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  if (target === null) {
    return (
      <span
        className={`font-serif text-[2.75rem] font-normal italic leading-none tracking-tight text-brand-dark ${className}`}
      >
        {value}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      className={`font-display text-[2.75rem] font-extrabold leading-none tabular-nums tracking-[-0.03em] text-brand-dark ${className}`}
    >
      {display ?? target}
      {suffix}
    </span>
  );
}
