import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, description, children }: Props) {
  return (
    <section
      className="relative overflow-hidden border-b border-[#E7E0D3]"
      style={{
        background:
          "radial-gradient(ellipse 55% 70% at 90% 10%, rgba(235, 101, 52, 0.09) 0%, transparent 65%), radial-gradient(ellipse 50% 65% at 10% 95%, rgba(227, 178, 60, 0.13) 0%, transparent 65%), linear-gradient(180deg, #fdfffc 0%, #f9f5ee 100%)",
      }}
    >
      <div className="shell relative py-10 sm:py-12 lg:py-14">
        <Reveal immediate className="max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3.5 text-[2.1rem] font-extrabold leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.45rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[1.06rem]">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
