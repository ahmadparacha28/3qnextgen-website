"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    quote:
      "“3QNEXTGEN has been our go-to supplier for Japanese auto parts for 5 years. Their pricing is consistently competitive and shipments arrive on time, every time. The dedicated account manager makes all the difference.”",
    author: "Sarah Jenkins",
    role: "Procurement Director - Gulf Auto Distributors LLC",
    image: "/images/avatar.png",
  },
  {
    quote:
      "“Working with 3QNEXTGEN has been a great experience. Their team is knowledgeable, responsive, and always willing to help us find the right parts. We appreciate their reliability and commitment to excellent customer service.”",
    author: "Marcus Vance",
    role: "Operations Director - AutoElite USA",
    image: "/images/avatar-2.png",
  },
  {
    quote:
      "“I have been using 3QNEXTGEN for a good few months and trades now and can safely say they are one of the best companies for your Logistics needs. They're just amazing to work with and really easily solves problems which don't even reach you due to his pro-activity”",
    author: "Marcus Henning",
    role: "CEO - Henning Automotive Group",
    image: "/images/avatar-3.png",
  },
];

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % testimonials.length);
  };

  return (
    <section className="overflow-hidden bg-[var(--brand-black)] px-[5%] py-12 lg:min-h-[735px] lg:pt-16">
      <SectionHeading
        label="Client Testimonials"
        labelDark
        title="Trusted By Businesses Worldwide"
        titleClassName="text-white"
      />
      <article
        className="relative mx-auto mt-12 flex max-w-2xl flex-col items-center overflow-hidden border-[19px] border-transparent p-8 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
        style={{
          borderImage:
            "radial-gradient(78.99% 95.57% at 17.38% 2.08%, rgba(255, 255, 255, 0.22) 0%, rgba(15, 17, 19, 0.1) 100%) 19",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("/images/client-testimonials-bg.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 flex w-full flex-col">
          <div
            className="mb-3 h-6 w-8 text-left text-[48px] leading-6 font-bold text-[var(--brand-red)]"
            aria-hidden="true"
          >
            “
          </div>
          <p
            className="mb-4 flex max-w-3xl items-center justify-center text-lg leading-relaxed font-medium text-white/95 italic sm:text-xl"
            aria-live="polite"
          >
            {testimonial.quote}
          </p>
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous testimonial"
              className="cursor-pointer p-1 text-[var(--brand-on-black)] transition-colors hover:text-white"
            >
              <ArrowRight className="size-5 rotate-180 lg:size-[52px]" />
            </button>
            <div className="w-[120px] rounded-full border-2 border-red-500 p-0.5 shadow-[0_0_12px_rgba(239,68,68,0.5)]">
              <div className="relative aspect-square w-full overflow-hidden rounded-full">
                <Image
                  src={testimonial.image}
                  alt={testimonial.author}
                  width={540}
                  height={540}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next testimonial"
              className="cursor-pointer p-1 text-[var(--brand-on-black)] transition-colors hover:text-white"
            >
              <ArrowRight className="size-5 lg:size-[52px]" />
            </button>
          </div>
          <div>
            <h3 className="text-base font-bold tracking-wide text-white">
              {testimonial.author}
            </h3>
            <p className="mt-1 text-xs font-semibold tracking-wider text-[var(--brand-on-black)] uppercase">
              {testimonial.role}
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
