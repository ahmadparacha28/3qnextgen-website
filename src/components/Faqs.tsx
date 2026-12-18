"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const faqs = [
  ["What services does 3QNEXTGEN provide?", "We provide air freight, sea freight, cargo consolidation, industrial supply movement, export coordination, and documentation support for international trade."],
  ["Do you handle both air and sea shipments?", "Yes, we provide flexible logistics solutions, coordinating both urgent air freight cargo and cost-effective sea freight (FCL and LCL) based on your budget and timeline."],
  ["Do you support shipments to the Middle East?", "Yes, the Middle East is our primary hub. We run frequent shipments and trade lanes across the region, backed by our local logistics network and warehouse operations."],
  ["Can you manage documentation and customs paperwork?", "Yes, we handle the full suite of documentation including commercial invoices, packing lists, customs declaration, SABER certificates, and export compliance."],
  ["Do you provide auto spare parts also?", "Yes, we have a dedicated sourcing network for OEM and high-quality aftermarket auto spare parts, delivering them globally with complete shipping support."],
] as const;

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-shell relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_50%,#fbf7f7_0%,#ffffff_50%,#f7f1f1_100%)] lg:min-h-[748px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[324px] -left-[324px] z-0 h-[652px] w-[652px] select-none opacity-[0.15] blur-[150px]"
        style={{ background: "radial-gradient(circle, #E63946 0%, #5F181D 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[652px] w-[652px] -translate-x-1/2 -translate-y-1/2 select-none opacity-10 blur-[150px]"
        style={{ background: "radial-gradient(circle, #E63946 0%, #5F181D 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[324px] -bottom-[324px] z-0 h-[652px] w-[652px] select-none opacity-[0.15] blur-[150px]"
        style={{ background: "radial-gradient(circle, #E63946 0%, #5F181D 100%)" }}
      />
      <div className="relative z-10">
        <SectionHeading
          label="FAQS"
          labelGap={false}
          title=""
          titleClassName="hidden"
        />
        <div className="mt-8 w-full space-y-4">
          {faqs.map(([question, answer], index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={question}
                className={`rounded-sm ${
                  isOpen
                    ? "bg-[var(--brand-black)] text-white shadow-md"
                    : "bg-[#2125290D] text-[var(--brand-black)] hover:bg-zinc-200/60 hover:shadow-xs"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="group flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left focus:outline-none md:px-8 md:py-6"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className={`text-lg font-bold tracking-tight sm:text-xl md:text-2xl ${isOpen ? "text-white" : "text-[var(--brand-black)]"}`}>
                    {question === "What services does 3QNEXTGEN provide?" ? (
                      <>
                        What services does <strong className="font-black">3QNEXTGEN</strong> provide?
                      </>
                    ) : (
                      question
                    )}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-8 w-8 shrink-0 ${isOpen ? "rotate-180 text-white" : "text-[var(--brand-black)] group-hover:text-[var(--brand-red)]"}`}
                  />
                </button>
                <div id={`faq-answer-${index}`} hidden={!isOpen} className="px-6 pb-6 md:px-8 md:pb-8">
                  <p className="max-w-4xl text-sm leading-relaxed text-zinc-400 sm:text-base md:text-lg">{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
