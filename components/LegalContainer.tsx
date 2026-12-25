import type { ReactNode } from "react";

export default function LegalContainer({ children }: { children: ReactNode }) {
  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <div className="shell">
        <div className="prose-legal max-w-3xl rounded-[28px] border border-line bg-white p-6 shadow-card sm:p-9 lg:p-11 [&>h2:first-child]:mt-0">
          {children}
        </div>
      </div>
    </section>
  );
}
