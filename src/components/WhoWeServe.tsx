import Image from "next/image";
import SectionHeading from "./SectionHeading";
import SectionGlow from "./SectionGlow";

const audiences = [
  ["/images/whoweserve/1.jpg", "Industrial Importers & Distributors", "Bulk supply movement for industrial goods, machinery parts, equipment, and trading materials."],
  ["/images/whoweserve/3.jpg", "Global Traders & Wholesalers", "Air and sea freight solutions for regular stock movement, consolidation, and export shipments."],
  ["/images/whoweserve/2.jpg", "Manufacturers & Project Suppliers", "Reliable freight and sourcing support for factories, contractors, and industrial projects."],
  ["/images/whoweserve/4.jpg", "Auto Spare Parts Buyers", "OEM and aftermarket spare parts sourcing with international shipping and documentation support."],
] as const;

export default function WhoWeServe() {
  return (
    <section className="section-shell relative overflow-hidden bg-[radial-gradient(circle_at_90%_80%,#fbf7f7_0%,#ffffff_60%,#f9f5f5_100%)] lg:min-h-[884px]">
      <SectionGlow />
      <div className="relative z-10">
        <SectionHeading label="Who We Serve" title="Global Industrial Supply & Trade Network" titleClassName="max-w-[688px]" />
        <p className="mt-6 mb-10 max-w-[900px] text-[16px] leading-[28px]">
          <strong>3QNEXTGEN</strong> supports businesses involved in international industrial supply, freight movement, and bulk product distribution, with a secondary focus on auto spare parts sourcing and delivery across the Middle East and global markets.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {audiences.map(([src, title, text]) => (
            <article key={title} className="flex items-center gap-4 text-left md:block md:text-center">
              <div className="h-[129px] w-[129px] shrink-0 overflow-hidden rounded-full md:mx-auto md:aspect-square md:h-auto md:w-full md:max-w-[288px]">
                <Image src={src} alt={title} width={640} height={427} className="h-full w-full rounded-full object-cover" />
              </div>
              <div className="min-w-0">
                <h3 className="mx-auto text-[16px] font-bold leading-[20px] md:mt-4 md:max-w-[288px] md:text-[20px] md:leading-[25px] md:text-center">{title}</h3>
                <p className="mx-auto mt-2 block max-w-[288px] text-[12px] leading-[19.5px] md:text-[15px] md:leading-[24px] lg:block">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
