import { useId } from "react";
import Link from "next/link";

export function LogoMark({
  className = "",
  ringOnDark = false,
}: {
  className?: string;
  ringOnDark?: boolean;
}) {
  const gradId = `ne-sun-${useId().replace(/:/g, "")}`;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] ${
        ringOnDark ? "ring-1 ring-white/15" : ""
      } ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E3B23C" />
            <stop offset="100%" stopColor="#EB6534" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill="#181817" />
        <g fill="#E3B23C">
          <path d="M32 10 L34.2 21 L29.8 21 Z" />
          <path d="M21 13.5 L27.6 22.8 L23.9 24.7 Z" />
          <path d="M43 13.5 L40.1 24.7 L36.4 22.8 Z" />
          <path d="M13 21.5 L23.2 27.2 L20.9 30.6 Z" />
          <path d="M51 21.5 L43.1 30.6 L40.8 27.2 Z" />
          <path d="M9.5 32.5 L20.2 33.4 L19.6 37.3 Z" />
          <path d="M54.5 32.5 L44.4 37.3 L43.8 33.4 Z" />
        </g>
        <path d="M18 42 A14 14 0 0 1 46 42 Z" fill={`url(#${gradId})`} />
        <rect x="11" y="45" width="42" height="3.4" rx="1.7" fill="#FDFFFC" />
        <rect
          x="18"
          y="51.2"
          width="28"
          height="2.6"
          rx="1.3"
          fill="#E3B23C"
          fillOpacity="0.72"
        />
      </svg>
    </span>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Narayanaa Enterprise, home"
      className="inline-flex items-center gap-2.5 rounded-lg"
    >
      <LogoMark ringOnDark={light} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.08rem] font-extrabold tracking-tight ${
            light ? "text-canvas" : "text-ink"
          }`}
        >
          Narayanaa
        </span>
        <span
          className={`mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.24em] ${
            light ? "text-canvas/65" : "text-muted"
          }`}
        >
          Enterprise
        </span>
      </span>
    </Link>
  );
}
