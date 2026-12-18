import Image from "next/image";
import SectionHeading from "./SectionHeading";

const stats = [
  ["6", "Continents"],
  ["20+", "Country"],
  ["3", "Office Locations"],
  ["Weekly", "Sea Departures"],
] as const;

const regions = [
  ["/images/globaloperations/middle-east.jpg", "Middle East", "Primary hub — Dubai warehouse"],
  ["/images/globaloperations/africa_image.jpg", "Africa", "Fastest-growing market"],
  ["/images/globaloperations/europe.jpg", "Europe", "Frankfurt branch office"],
  ["/images/globaloperations/asia-pacific.jpg", "Asia Pacific", "High-volume export corridor"],
  ["/images/globaloperations/american.jpg", "Americans", "Primary hub — Dubai warehouse"],
  ["/images/globaloperations/ocenia.jpg", "Oceania", "Air express available"],
] as const;

export default function GlobalOperations() {
  return (
    <section className="section-shell overflow-hidden bg-[var(--brand-black)] lg:min-h-[971px]">
      <SectionHeading
        label="Global Operations"
        labelDark
        title={
          <>
            <span className="text-[var(--brand-on-black)]">Our Global Reach</span>
            <span className="text-[var(--brand-red)]"> — 50+ Countries</span>
          </>
        }
        titleClassName="responsive-section-title my-6 italic"
      />
      <div className="relative mb-14 h-64 w-full overflow-hidden rounded-sm sm:h-80">
        <Image src="/images/shipment.jpg" alt="Container ship" fill sizes="(max-width: 768px) 100vw, 1282px" className="object-cover brightness-50" />
        <div className="absolute inset-x-0 bottom-8 grid grid-cols-2 text-center text-[var(--brand-on-black)] sm:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col items-center justify-center px-3 text-center">
              <span className="mb-1 font-poppins text-4xl leading-none font-bold lg:text-6xl">{value}</span>
              <span className="text-sm sm:text-xl">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <h3 className="font-poppins text-3xl font-bold tracking-tight italic text-[var(--brand-on-black)] sm:text-4xl">Regions we Export to</h3>
      <div className="mt-10 mb-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {regions.map(([src, name, detail]) => (
          <article key={name} className="text-center">
            <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-full">
              <Image src={src} alt={name} width={640} height={640} className="h-full w-full rounded-full object-cover" />
              <div className="pointer-events-none absolute inset-0 h-full w-full bg-black/38" />
            </div>
            <h4 className="mt-4 mb-1 text-base font-normal text-[var(--brand-on-black)]">{name}</h4>
            <p className="flex items-center justify-center gap-1 text-xs leading-tight text-[var(--brand-on-black)]">
              <span className="mb-1 size-2 shrink-0 rounded-full bg-[var(--brand-on-black)]" />
              <span className="text-center">{detail}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
