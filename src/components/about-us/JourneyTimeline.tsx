import SectionHeading from "@/components/SectionHeading";

const milestones = [
  {
    year: "2020",
    title: "Founded in India",
    description:
      "3QNEXTGEN was established with a vision to support businesses in international trade, sourcing, and supply movement with reliable coordination and professional service.",
  },
  {
    year: "2021",
    title: "Global Supply Network Started",
    description:
      "We began building trusted supplier and trade connections for industrial goods, commercial materials, machinery items, and selected auto spare parts.",
  },
  {
    year: "2022",
    title: "Air & Sea Freight Coordination",
    description:
      "Expanded into air freight and sea freight support, helping businesses move urgent shipments, bulk cargo, and trading goods across borders.",
  },
  {
    year: "2023",
    title: "Middle East Trade Focus",
    description:
      "Strengthened our focus on Middle East markets by supporting importers, distributors, project suppliers, and trading companies with sourcing and logistics solutions.",
  },
  {
    year: "2024",
    title: "Industrial Supply Expansion",
    description:
      "Developed broader support for industrial supply movement, cargo consolidation, documentation, export coordination, and international shipment handling.",
  },
  {
    year: "Today",
    title: "Moving Business Across Borders",
    description:
      "3QNEXTGEN continues to support global trade through air freight, sea freight, industrial supply movement, and secondary auto spare parts sourcing for international buyers.",
  },
] as const;

export default function JourneyTimeline() {
  return (
    <section className="relative overflow-hidden bg-[var(--brand-black)] px-[5%] py-12 text-white lg:min-h-[751px]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Our Journey"
          labelDark
          title={
            <>
              From 2020 to{" "}
              <span className="text-[var(--brand-red)]">
                Global Trade Movement
              </span>
            </>
          }
          titleClassName="italic text-white"
        />
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute top-[88px] right-[8%] left-[8%] z-0 hidden h-3 bg-[var(--brand-on-black)]/50 lg:block"
          />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
            {milestones.map((milestone) => (
              <li
                key={milestone.year}
                className="relative text-center lg:px-1"
              >
                <p className="font-poppins text-xl leading-none font-black tracking-tight text-[var(--brand-red)] italic lg:text-5xl">
                  {milestone.year}
                </p>
                <span className="relative z-10 mx-auto mt-4 flex size-14 items-center justify-center rounded-full border-2 border-dashed border-[#d9d9d9] bg-[var(--brand-black)]">
                  <span className="size-3 rounded-full bg-white" />
                </span>
                <h3 className="mt-10 text-sm font-bold leading-tight sm:text-base">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--brand-on-black)]">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
