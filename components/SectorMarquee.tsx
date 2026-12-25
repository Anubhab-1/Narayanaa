import {
  Building2,
  CalendarRange,
  Factory,
  GraduationCap,
  Landmark,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const items = [
  { label: "Corporate Offices", icon: Building2 },
  { label: "Educational Institutions", icon: GraduationCap },
  { label: "Manufacturing & Industrial", icon: Factory },
  { label: "Government & Public Sector", icon: Landmark },
  { label: "Healthcare Organisations", icon: Stethoscope },
  { label: "Events & Exhibitions", icon: CalendarRange },
  { label: "GSTIN 19BIDPC1850J1ZE", icon: ShieldCheck, mono: true },
];

export default function SectorMarquee() {
  return (
    <div
      className="marquee-mask group relative overflow-hidden py-1.5"
      aria-label="Sectors and credentials"
    >
      <div className="marquee-track flex w-max items-center gap-3">
        {[...items, ...items].map((item, i) => {
          const Icon = item.icon;
          return (
            <span
              key={`${item.label}-${i}`}
              aria-hidden={i >= items.length}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink shadow-[0_1px_2px_rgba(24,24,23,0.03)] transition hover:border-brand-dark/30 hover:bg-white"
            >
              <Icon className="h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />
              <span
                className={
                  item.mono
                    ? "font-mono text-[12.5px] font-bold tracking-tight whitespace-nowrap"
                    : "whitespace-nowrap"
                }
              >
                {item.label}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
