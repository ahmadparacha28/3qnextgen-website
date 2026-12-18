"use client";

import Image from "next/image";
import { useRef } from "react";
import SectionHeading from "@/components/SectionHeading";

const leaders = [
  {
    name: "Syed Sharfuddin Quadri",
    role: "Chief Executive Officer",
    image: "/images/team/ceo-image.jpeg",
    biography:
      "Syed Sharfuddin Quadri brings over two decades of diverse experience in automotive trade, supply chain management, and international business to 3QNEXTGEN. Founded in 2009, 3QNEXTGEN was born from a vision to provide seamless access to quality automotive spare parts globally. With deep expertise in sourcing, logistics, and market expansion, Syed has built a trusted brand that serves clients across the Middle East, Africa, and Asia. He is dedicated to fostering long-term partnerships and delivering exceptional value through integrity, reliability, and a customer-first approach.",
  },
  {
    name: "Mohammad Salman",
    role: "Director Fleet Management",
    image: "/images/team/director-fleet.jpeg",
    biography:
      "Mohammad Salman leads the Fleet Management division at 3QNEXTGEN, overseeing fleet operations, maintenance, and optimization. With extensive experience in fleet management and logistics, he ensures efficient and cost-effective fleet operations. His expertise in fleet management and logistics ensures seamless operations and delivery of services to clients.",
  },
  {
    name: "Syed Masood Hussaini",
    role: "Managing Director",
    image: "/images/team/director-managing.jpeg",
    biography:
      "Syed Masood Hussaini oversees strategy, partnerships, and global expansion for 3QNEXTGEN. With deep expertise in supply chain management and international trade, he has been instrumental in scaling the company's operations and enhancing its market presence across the Middle East, Africa, and Asia. Masood is committed to driving innovation, maintaining operational excellence, and delivering sustainable value to clients and stakeholders worldwide.",
  },
  {
    name: "Mohammad Fayyaz",
    role: "Marketing Director",
    image: "/images/team/director-marketing.jpeg",
    biography:
      "Mohammad Fayyaz is the Marketing Director of 3QNEXTGEN, responsible for the overall marketing and brand management of the company. With extensive experience in marketing and brand management, he has played a pivotal role in the growth and success of 3QNEXTGEN. His expertise in marketing and brand management ensures seamless operations and delivery of services to clients.",
  },
  {
    name: "Muhammad Khan",
    role: "Sales Director",
    image: "/images/team/director-sales.jpeg",
    biography:
      "Muhammad Khan is the Sales Director of 3QNEXTGEN, responsible for the overall sales and revenue growth of the company. With extensive experience in sales and business development, he has played a pivotal role in the growth and success of 3QNEXTGEN. His expertise in sales and business development ensures seamless operations and delivery of services to clients.",
  },
] as const;

function CarouselArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-10 w-10 ${direction === "left" ? "rotate-180" : ""}`}
    >
      <path
        fill="currentColor"
        d="M8.034 22.933 8 22.899l10.608-10.634L8 1.632l.034-.034h5.319L24 12.264 13.353 22.931z"
      />
      <path fill="currentColor" d="M0 10.488h18.666v3.555H0z" />
    </svg>
  );
}

export default function LeadershipTeam() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const firstCard = carousel.firstElementChild;
    if (!firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap);

    carousel.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="overflow-hidden bg-[var(--brand-black)] px-[5%] py-12 text-white lg:min-h-[1038px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="The People Behind 3QNEXTGEN"
          labelDark
          title="Meet Our Leadership Team"
          titleClassName="mt-6 italic text-white"
        />

        <div
          ref={carouselRef}
          role="region"
          className="about-team-carousel mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3"
          aria-label="Leadership profiles"
        >
          {leaders.map((leader) => (
            <article
              key={leader.name}
              className="w-full max-w-[420px] shrink-0 snap-start overflow-hidden sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <div className="relative mx-auto size-40 overflow-hidden rounded-full sm:size-44 lg:size-60">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  sizes="(min-width: 1024px) 240px, 160px"
                  className="object-cover"
                />
              </div>
              <div className="mt-5">
                <h3 className="text-base font-bold">{leader.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[var(--brand-red)]">
                  {leader.role}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--brand-on-black)]">
                  {leader.biography}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => scrollCarousel(-1)}
            className="cursor-pointer p-2 text-[var(--brand-on-black)] transition-colors duration-200 select-none hover:text-white active:scale-95"
          >
            <CarouselArrow direction="left" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => scrollCarousel(1)}
            className="cursor-pointer p-2 text-[var(--brand-on-black)] transition-colors duration-200 select-none hover:text-white active:scale-95"
          >
            <CarouselArrow direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
