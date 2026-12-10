// "use client";

// import { ArrowUp, ShieldCheck } from "lucide-react";

// export function DisclaimerControl() {
//   return <button type="button" onClick={() => { sessionStorage.removeItem("pg_law_bci_accepted"); window.location.reload(); }} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-accent uppercase hover:underline"><ShieldCheck className="h-4 w-4"/><span>Bar Council of India Disclaimer</span></button>;
// }

// export function BackToTop() {
//   return <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white/80 hover:border-white hover:text-white"><span>Top</span><ArrowUp className="h-3.5 w-3.5"/></button>;
// }


"use client";

import { ChevronUp, ShieldCheck } from "lucide-react";

export function DisclaimerControl() {
  return (
    <button
      type="button"
      onClick={() => {
        sessionStorage.removeItem("pg_law_bci_accepted");
        window.location.reload();
      }}
      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-accent uppercase hover:underline"
    >
      <ShieldCheck className="h-4 w-4" />
      <span>Bar Council of India Disclaimer</span>
    </button>
  );
}

export function BackToTop({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`flex h-12 w-12 items-center justify-center bg-brand-accent text-brand-primary-dark transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <ChevronUp className="h-6 w-6" strokeWidth={1.8} />
    </button>
  );
}