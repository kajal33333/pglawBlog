"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { siteContent } from "@/data/siteContent";

const STORAGE_KEY = "pg_law_bci_accepted";

export default function BciDisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const hasAccepted = sessionStorage.getItem(STORAGE_KEY) === "true";
    if (!hasAccepted) {
      // This state mirrors sessionStorage once on mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsOpen(true);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleProceed = () => {
    if (!accepted) return;
    sessionStorage.setItem(STORAGE_KEY, "true");
    document.body.style.overflow = "";
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bci-disclaimer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-brand-accent-soft bg-white p-8 shadow-2xl md:p-10"
          >
            <div className="mb-6 flex items-center justify-between border-b border-brand-accent-soft pb-5">
              <div className="relative h-10 w-40">
                <Image
                  src={siteContent.brand.logoSrc}
                  alt={siteContent.brand.logoAlt}
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest text-neutral-500 uppercase">
                <ShieldCheck className="h-4 w-4 text-brand-primary" />
                Bar Council of India Notice
              </span>
            </div>

            <h2
              id="bci-disclaimer-title"
              className="font-serif text-3xl font-semibold text-brand-primary"
            >
              {siteContent.bciDisclaimer.heading}
            </h2>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-neutral-700">
              {siteContent.bciDisclaimer.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-brand-accent-soft pt-6">
              <label className="flex cursor-pointer items-start gap-3 text-sm font-medium text-neutral-800">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-brand-primary"
                />
                <span>{siteContent.bciDisclaimer.checkboxLabel}</span>
              </label>

              <button
                type="button"
                disabled={!accepted}
                onClick={handleProceed}
                className="mt-6 w-full bg-brand-primary px-6 py-3.5 text-sm font-medium tracking-wider text-white uppercase transition-all duration-300 hover:bg-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                {siteContent.bciDisclaimer.proceedButtonLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}