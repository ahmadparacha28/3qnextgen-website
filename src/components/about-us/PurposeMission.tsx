import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import SectionGlow from "@/components/SectionGlow";

const missionPoints = [
  "Provide reliable air and sea freight solutions for international cargo",
  "Support industrial supply movement, project materials, and trading goods",
  "Offer cargo consolidation, export coordination, and documentation support",
  "Assist selected auto spare parts sourcing as a secondary service",
  "Build long-term business relationships through trust, transparency, and timely delivery",
] as const;

export default function PurposeMission() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(at_60%_40%,#f0d4d4_0%,#f5f0f0_40%,#fff_70%)] px-[5%] py-12 lg:min-h-[1011px]">
      <SectionGlow />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="Purpose and Direction"
          title="What Drives Us Every Day"
          titleClassName="italic"
        />

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-7">
            <article className="rounded-sm bg-[#212529] p-6 text-white shadow-lg sm:p-8">
              <h3 className="text-2xl font-bold">Vision</h3>
              <p className="mt-3 text-base leading-relaxed sm:text-lg">
                “To become a trusted global logistics and industrial supply
                partner, connecting businesses across borders through reliable
                air freight, sea freight, and seamless trade movement.”
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                We envision a future where businesses can move industrial
                goods, project materials, machinery parts, and commercial
                supplies across international markets with confidence,
                transparency, and speed. Our goal is to simplify global supply
                movement, especially across the Middle East and key trade
                regions.
              </p>
            </article>

            <article className="rounded-sm bg-[var(--brand-red)] p-6 text-white shadow-lg sm:p-8">
              <h3 className="text-2xl font-bold">Mission</h3>
              <p className="mt-3 text-base leading-relaxed sm:text-lg">
                “To deliver dependable freight, sourcing, and supply movement
                solutions with professional coordination, clear documentation,
                and customer-focused service.”
              </p>
              <ul className="mt-4 space-y-3">
                {missionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-full shadow-xl lg:col-span-5 lg:translate-y-8">
            <Image
              src="/images/About-Page/purpose/1.jpg"
              alt="Cargo Plane Operations"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/25" />
          </div>
        </div>
      </div>
    </section>
  );
}
