import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionGlow from "./SectionGlow";

type DifferenceItem = {
  src: string;
  number: string;
  title: string;
  text: string;
};

const differences: readonly DifferenceItem[] = [
  {
    src: "/images/difference/placeholder-1.jpg",
    number: "1",
    title: "Verified Global Sourcing",
    text: "We source industrial goods, machinery items, trading materials, and selected auto spare parts through trusted suppliers and verified trade partners.",
  },
  {
    src: "/images/difference/placeholder-2.jpg",
    number: "2",
    title: "Competitive International Pricing",
    text: "Our global supply network helps businesses get better pricing, bulk order support, and transparent quotations for industrial and spare parts requirements.",
  },
  {
    src: "/images/difference/placeholder-3.jpg",
    number: "3",
    title: "Relaibale Air & Sea Freight",
    text: "From urgent air shipments to bulk sea freight movement, we coordinate cargo smoothly across international markets, especially the Middle East.",
  },
  {
    src: "/images/difference/placeholder-4.jpg",
    number: "4",
    title: "Complete Documentation Support",
    text: "We support invoices, packing lists, certificates, shipping documents, customs paperwork, and export compliance for hassle-free trade.",
  },
] as const;

const companyValues: readonly DifferenceItem[] = [
  {
    src: "/images/difference/placeholder-1.jpg",
    number: "1",
    title: "Integrity",
    text: "We operate with complete transparency in every transaction. Our pricing is honest, our documentation is accurate, and our commitments are kept — no exceptions, no excuses.",
  },
  {
    src: "/images/difference/placeholder-2.jpg",
    number: "2",
    title: "Quality",
    text: "Every part we supply meets OEM-equivalent standards. We source exclusively from certified manufacturers and conduct multi-point inspection before dispatch — grey-market parts have no place here.",
  },
  {
    src: "/images/difference/placeholder-3.jpg",
    number: "3",
    title: "Reliability",
    text: "Deadlines are not suggestions. When we confirm a delivery window, our team works backward from that date to ensure it happens. 97%+ on-time delivery rate across all shipping modes.",
  },
  {
    src: "/images/difference/placeholder-4.jpg",
    number: "4",
    title: "Excellence",
    text: "From the first email to the final delivery, every touchpoint reflects our commitment to being best-in-class. We set the standard for professionalism in global auto parts trade.",
  },
] as const;

export default function Difference({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const isAbout = variant === "about";
  const items = isAbout ? companyValues : differences;

  return (
    <section
      className={
        isAbout
          ? "relative overflow-hidden bg-[radial-gradient(circle_at_10%_20%,#fbf7f7_0%,#fff_50%,#f7f1f1_100%)] px-[5%] py-12 lg:min-h-[1144px]"
          : "section-shell relative overflow-hidden bg-[radial-gradient(circle_at_10%_20%,#fbf7f7_0%,#ffffff_50%,#f7f1f1_100%)] lg:min-h-[1248px]"
      }
    >
      <SectionGlow />
      <div
        className={
          isAbout ? "relative z-10 mx-auto max-w-7xl" : "relative z-10"
        }
      >
        {isAbout ? (
          <h2 className="flex items-center gap-3 font-poppins text-3xl leading-tight font-bold tracking-tight uppercase lg:text-4xl">
            <Plane
              aria-hidden="true"
              className="size-9 shrink-0 text-[var(--brand-black)]"
            />
            What Drives Us Every Day
          </h2>
        ) : (
          <SectionHeading
            label="The 3QNEXTGEN Difference"
            title=""
            titleClassName="hidden"
          />
        )}
        <div
          className={
            isAbout ? "mt-6 space-y-8 lg:space-y-0" : "space-y-8 lg:space-y-0"
          }
        >
          {items.map((item, index) => {
            const imageOnRight = index % 2 === 1;

            return (
              <article
                key={item.title}
                className={
                  isAbout
                    ? `flex flex-col items-center gap-5 lg:flex-row lg:gap-6 ${
                        imageOnRight ? "lg:flex-row-reverse" : ""
                      }`
                    : `flex w-full items-center gap-3 text-left ${
                        imageOnRight
                          ? "lg:flex-row-reverse lg:text-right"
                          : ""
                      }`
                }
              >
                <div
                  className={
                    isAbout
                      ? "relative mx-auto size-36 shrink-0 overflow-hidden rounded-full sm:size-40 lg:mx-0 lg:size-60"
                      : "relative aspect-square w-28 shrink-0 overflow-hidden rounded-full sm:w-40 lg:w-60"
                  }
                >
                  <Image
                    src={item.src}
                    alt={`${item.title} ${item.number}`}
                    fill
                    sizes={
                      isAbout
                        ? "(min-width: 1024px) 240px, 144px"
                        : "240px"
                    }
                    className={
                      isAbout
                        ? "object-cover"
                        : "rounded-full object-cover"
                    }
                  />
                  {isAbout ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-6xl font-bold text-white/90">
                      {item.number}
                    </span>
                  ) : (
                    <>
                      <div className="pointer-events-none absolute inset-0 bg-black/38" />
                      <span className="absolute inset-0 z-10 flex items-center justify-center text-5xl leading-none font-black text-transparent [-webkit-text-stroke:2px_#cbcfd2] lg:text-8xl">
                        {item.number}
                      </span>
                    </>
                  )}
                </div>
                <div
                  className={
                    isAbout
                      ? `w-full max-w-[620px] text-center lg:text-left ${
                          imageOnRight ? "lg:text-right" : ""
                        }`
                      : "min-w-0 flex-1"
                  }
                >
                  <h3
                    className={
                      isAbout
                        ? "text-2xl leading-tight font-medium lg:text-4xl"
                        : "mb-1 break-words font-poppins text-lg leading-tight font-medium sm:text-2xl lg:text-4xl"
                    }
                  >
                    {item.title}
                  </h3>
                  <p
                    className={
                      isAbout
                        ? "mt-2 text-base leading-relaxed text-zinc-700 lg:text-xl"
                        : `max-w-[608px] break-words text-sm leading-relaxed lg:text-xl ${
                            imageOnRight ? "lg:ml-auto" : ""
                          }`
                    }
                  >
                    {item.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        {!isAbout && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/contact-us"
              className="inline-flex h-14 items-center gap-3 bg-zinc-900 px-10 py-4 text-base font-semibold tracking-wide text-white"
            >
              Start Your First Order
              <ArrowRight aria-hidden="true" size={20} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
