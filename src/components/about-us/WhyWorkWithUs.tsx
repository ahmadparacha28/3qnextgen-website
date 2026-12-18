import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import SectionGlow from "@/components/SectionGlow";

const reasons = [
  {
    title: "We Guarantee What We Supply",
    image: "/images/difference/placeholder-3.jpg",
    alt: "We Guarantee What We Supply",
    description:
      "Every product shipped by 3QNEXTGEN passes a documented quality inspection. We work only with certified OEM and ISO-compliant manufacturers. If a part fails to meet spec on arrival, we replace it — full stop. Our 97%+ client retention rate is built on this promise.",
    metrics: [
      ["ISO 9001", "Quality Certification"],
      ["97%+", "Client Retention"],
      ["Zero", "Grey-Market Sourcing"],
    ],
  },
  {
    title: "Speed That Matches Your Business",
    image: "/images/Footer/footer-image.jpg",
    alt: "Speed That Matches Your Business",
    description:
      "In the auto parts business, every hour of delay costs money. Our turnaround from RFQ submission to confirmed availability and pricing is under 24 hours. Sea freight containers depart weekly; air express leaves within 48 hours of payment. We track every shipment proactively so you don't have to chase us.",
    metrics: [
      ["<24h", "RFQ Response Time"],
      ["Weekly", "Sea Freight Sailings"],
      ["48h", "Air Dispatch SLA"],
    ],
  },
  {
    title: "A Partner, Not Just a Supplier",
    image: "/images/shipment.jpg",
    alt: "A Partner, Not Just a Supplier",
    description:
      "We don't do anonymous B2B. Every 3QNEXTGEN client — from a single workshop to a multi-country distributor — gets a named account manager who knows their business. One contact for sourcing, pricing, shipping, documentation, and after-sale. No departments to navigate. No tickets to raise.",
    metrics: [
      ["1-on-1", "Dedicated Manager"],
      ["Multi-lingual", "Support Team"],
      ["5,000+", "Business served"],
    ],
  },
] as const;

export default function WhyWorkWithUs() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(#f0d4d4_0%,#f5f0f0_40%,#fff_70%)] px-[5%] py-12 lg:min-h-[1516px]">
      <SectionGlow />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="Why Work With Us"
          title={
            <>
              Reasons <span className="text-[var(--brand-red)]">Businesses</span>{" "}
              Stay With Us
            </>
          }
          titleClassName="mt-6 italic"
        />

        <div className="mt-10 space-y-10 lg:space-y-0">
          {reasons.map((reason, index) => (
            <article
              key={reason.title}
              className={`grid items-center gap-6 lg:grid-cols-12 lg:gap-8 ${
                index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-full lg:col-span-4 lg:max-w-[420px]">
                <Image
                  src={reason.image}
                  alt={reason.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div
                className={`text-center lg:col-span-8 lg:text-left ${
                  index % 2 === 1
                    ? "lg:col-start-1 lg:row-start-1 lg:text-left"
                    : "lg:col-start-5"
                }`}
              >
                <h3 className="text-2xl font-bold sm:text-3xl">
                  {reason.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-700">
                  {reason.description}
                </p>
                <dl className="mt-4 grid grid-cols-3 gap-3 text-left">
                  {reason.metrics.map(([value, label]) => (
                    <div key={label}>
                      <dt className="text-sm font-bold text-[var(--brand-red)] sm:text-base">
                        {value}
                      </dt>
                      <dd className="mt-1 text-[10px] leading-snug text-zinc-600">
                        {label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
