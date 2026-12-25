import Image from "next/image";
import { CalendarRange, ClipboardList, Package, Printer, type LucideIcon } from "lucide-react";
import { solutions, type Solution } from "@/lib/solutions";

const themes: Record<
  Solution["visual"],
  {
    icon: LucideIcon;
    code: string;
    image: string;
    alt: string;
    caption: string;
    tiles: { label: string; offeringIndex: number }[];
  }
> = {
  branding: {
    icon: Package,
    code: "01",
    image: "/images/branding-merchandise.jpg",
    alt: "Curated corporate branding merchandise including insulated drinkware, embossed notebook, canvas tote, and lanyard",
    caption: "Onboarding Kits & Branded Merchandise",
    tiles: [
      { label: "Welcome Kits", offeringIndex: 0 },
      { label: "Drinkware", offeringIndex: 1 },
      { label: "Lanyards & IDs", offeringIndex: 2 },
      { label: "Stationery", offeringIndex: 3 },
    ],
  },
  printing: {
    icon: Printer,
    code: "02",
    image: "/images/printing-visuals.jpg",
    alt: "Modern corporate lobby featuring architectural wayfinding signage, frosted vinyl graphics, and retractable roll-up banner",
    caption: "Signage, Vinyl & Display Printing",
    tiles: [
      { label: "Flex Prints", offeringIndex: 0 },
      { label: "Vinyl Graphics", offeringIndex: 1 },
      { label: "Standees", offeringIndex: 3 },
      { label: "Signage", offeringIndex: 4 },
    ],
  },
  procurement: {
    icon: ClipboardList,
    code: "03",
    image: "/images/procurement-essentials.jpg",
    alt: "Organised enterprise procurement display with dispatch boxes, paper reams, IT peripherals, and safety PPE gear",
    caption: "Recurring B2B Supplies & PPE",
    tiles: [
      { label: "Office Supplies", offeringIndex: 0 },
      { label: "IT Essentials", offeringIndex: 1 },
      { label: "Safety PPE", offeringIndex: 4 },
      { label: "Housekeeping", offeringIndex: 3 },
    ],
  },
  events: {
    icon: CalendarRange,
    code: "04",
    image: "/images/event-infrastructure.jpg",
    alt: "Contemporary corporate conference registration desk with seamless media wall backdrop, queue stanchions, and signage",
    caption: "Event Fabrication & On-Ground Setup",
    tiles: [
      { label: "Registration", offeringIndex: 0 },
      { label: "Backdrops", offeringIndex: 2 },
      { label: "Stanchions", offeringIndex: 3 },
      { label: "Canopies", offeringIndex: 4 },
    ],
  },
};

export default function SolutionVisual({
  variant,
  title,
  className = "",
}: {
  variant: Solution["visual"];
  title: string;
  className?: string;
}) {
  const theme = themes[variant];
  const Icon = theme.icon;
  const solution = solutions.find((s) => s.visual === variant);
  const previewTiles = solution
    ? theme.tiles
        .map((t) => ({ label: t.label, item: solution.offerings[t.offeringIndex] }))
        .filter((t): t is { label: string; item: NonNullable<typeof t.item> } =>
          Boolean(t.item)
        )
    : [];

  return (
    <div
      className={`group overflow-hidden rounded-[28px] border border-line bg-white p-3 shadow-card transition duration-500 hover:shadow-lift ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink">
        <Image
          src={theme.image}
          alt={theme.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="img-zoom object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-brand-dark shadow-sm backdrop-blur-sm">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="rounded-full bg-ink/80 px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-accent backdrop-blur-sm">
            MODULE {theme.code}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
            {theme.caption}
          </p>
          <p className="mt-1 font-display text-lg font-bold leading-snug text-canvas">
            {title}
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {previewTiles.map(({ label, item }) => (
          <div
            key={label}
            className="overflow-hidden rounded-xl border border-line bg-canvas transition duration-300 group-hover:border-ink/15"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 42vw, 12vw"
                className="object-cover"
              />
            </div>
            <div className="px-2 py-1.5">
              <span className="block truncate text-[10.5px] font-bold leading-tight text-ink">
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
