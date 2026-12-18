import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import SectionGlow from "./SectionGlow";

const bullets = [
  "Air freight for urgent shipments",
  "Sea freight for bulk cargo",
  "OEM & aftermarket auto spare parts",
  "Middle East & global supply network",
  "Cargo consolidation and packing",
  "Customs & export documentataion",
  "B2B support for traders and distributors",
] as const;

export default function WhoWeAre() {
  return (
    <section className="section-shell relative overflow-hidden bg-[radial-gradient(circle_at_10%_20%,#fbf7f7_0%,#ffffff_50%,#f7f1f1_100%)] lg:min-h-[892px]">
      <SectionGlow />
      <div className="relative z-10 grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionHeading
            label="Who We Are"
            title={
              <>
                <span className="block">Global Logistics &amp; Auto</span>
                <span className="block">Parts Supply Partner</span>
              </>
            }
          />
          <p className="mt-6 max-w-[640px] text-[16px] leading-[28px]">
            <strong>3QNEXTGEN</strong> provides reliable air freight, sea freight, and international auto spare parts distribution across the Middle East and global markets. We support importers, distributors, and businesses with fast sourcing, smooth shipping, cargo consolidation, and complete documentation support.
          </p>
          <p className="mt-4 max-w-[640px] text-[16px] leading-[28px]">
            From urgent spare parts by air to bulk shipments by sea, we ensure every order is handled with accuracy, transparency, and professional care.
          </p>
          <ul className="mt-6 space-y-4 pt-2 text-[15px] leading-[24px]">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/contact-us"
            className="mt-8 inline-flex h-14 items-center justify-center rounded-[4px] bg-[var(--brand-red)] px-8 text-[13px] font-black uppercase italic tracking-widest text-white"
          >
            Learn More
          </Link>
        </div>

        <div className="relative mx-auto h-[338px] w-full max-w-[520px] md:h-[520px] lg:mx-0 lg:ml-auto">
          <Image src="/images/whoweare/1.jpg" alt="Truck Logistics Placeholder" width={900} height={621} className="absolute right-0 top-0 aspect-square w-full max-w-[338px] rounded-full object-cover md:top-16 md:w-[320px]" />
          <Image src="/images/whoweare/2.jpg" alt="Cargo Cargo Containers" width={900} height={600} className="absolute left-8 top-[260px] z-10 hidden h-[320px] w-[320px] rounded-full object-cover md:block" />
          <Image src="/images/whoweare/3.jpg" alt="Air Cargo Freight" width={900} height={675} className="absolute right-0 top-[416px] hidden h-[320px] w-[320px] rounded-full object-cover md:block" />
        </div>
      </div>
    </section>
  );
}
