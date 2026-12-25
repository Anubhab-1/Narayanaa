import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="shell relative flex min-h-[62vh] flex-col items-start justify-center py-20">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          The link may be old or misspelled. Go back to the homepage or send us your
          requirement directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Back to Home
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact &amp; RFQ
          </Link>
        </div>
      </div>
    </section>
  );
}
