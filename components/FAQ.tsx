"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { product } from "@/lib/product";

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-20">
      <div className="container-page max-w-3xl">
        <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-blush-700">Questions</p>
        <h2 className="mt-3 text-center text-3xl font-bold text-rosewood md:text-4xl">Frequently Asked Questions</h2>
        <div className="mt-10 divide-y divide-blush-100 rounded-[24px] border border-blush-100 bg-white shadow-soft">
          {product.faqs.map((faq, index) => (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-rosewood"
              >
                {faq.question}
                <ChevronDown className={`h-5 w-5 shrink-0 text-blush-700 transition ${open === index ? "rotate-180" : ""}`} />
              </button>
              {open === index ? <p className="px-5 pb-5 leading-7 text-rosewood/70">{faq.answer}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
