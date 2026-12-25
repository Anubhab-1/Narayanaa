"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyGstinButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy GSTIN ${value}`}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold transition-all duration-200 ${
        copied
          ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
          : "border-canvas/20 bg-canvas/10 text-canvas/90 hover:border-accent/60 hover:text-accent"
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copy GSTIN
        </>
      )}
    </button>
  );
}
