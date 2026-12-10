
'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQs({ faqs = [] }) {
  //const [openIndex, setOpenIndex] = useState(null);
  const [openIndex, setOpenIndex] = useState(0);

  const validFaqs = Array.isArray(faqs)
    ? faqs.filter((faq) => {
        const question =
          faq?.summary || faq?.question || faq?.title || '';

        return String(question).trim().length > 0;
      })
    : [];

  if (!validFaqs.length) return null;

  return (
    <section className="mx-auto w-full max-w-5xl border-stone-300/70">
    <h2
  id="faqs-section"
  className="font-['Raleway',sans-serif] mb-6 text-[px] font-normal uppercase tracking-wide text-stone-900"
>FAQS
</h2>

      <div className="space-y-3">
        {validFaqs.map((faq, index) => {
          const question =
            faq.summary || faq.question || faq.title || '';

          const answer = faq.answer || faq.content || '';
          const isOpen = openIndex === index;

          return (
            <div
              key={`${question}-${index}`}
              className="overflow-hidden border border-stone-300/80 "
            >
             <button
  type="button"
  onClick={() => setOpenIndex(isOpen ? null : index)}
  aria-expanded={isOpen}
  className="flex w-full items-center justify-start gap-3 px-4 py-4 text-left transition-colors hover:bg-stone-200/50 sm:px-6"
>
  {isOpen ? (
    <Minus className="h-5 w-5 shrink-0 text-black" />
  ) : (
    <Plus className="h-5 w-5 shrink-0 text-black" />
  )}

  <span className="font-['Open_Sans'] text-[15px] font-normal leading-6 text-stone-900">
    {question}
  </span>
</button>

              {isOpen && (
                <div className="border-t border-stone-300/70 px-4 py-4 text-sm leading-7 text-stone-700 sm:px-6 sm:text-base">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: String(answer),
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
