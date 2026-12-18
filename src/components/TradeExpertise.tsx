import { Award, ChartNoAxesCombined, Clock3, FileCheck2, Package, Plane, Ship, UsersRound } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionGlow from "./SectionGlow";

const skills = [
  ["International Trade Law", "95%"],
  ["HS Code & Tariff Classification", "90%"],
  ["Customs Documentation", "85%"],
  ["Freight Negotiation", "93%"],
  ["Supply Chain Optimisation", "95%"],
] as const;

const tradeStats = [
  ["5+", "YEARS TRADING"],
  ["$2M+", "TRADE VOLUME"],
  ["50+", "COUNTRIES"],
] as const;

const credentials = [
  [Award, "ISO 9001:2015 Certified", "Quality Management System"],
  [UsersRound, "120+ Vetted Suppliers", "OEM & certified aftermarket"],
  [FileCheck2, "Full Customs Compliance", "SONCAP, PVOC, COO Ready"],
  [ChartNoAxesCombined, "50+ Active Trade Corridors", "Established shipping lanes"],
] as const;

const shipping = [
  [Ship, "Sea Freight", "FCL & LCL — weekly sailings", "15–35 days"],
  [Plane, "Air Freight", "Express & standard options", "3–7 days"],
  [Package, "Courier / DHL", "Door-to-door, small parcels", "2–5 days"],
  [Clock3, "Processing Time", "Order confirmation to dispatch", "24–72 hours"],
] as const;

export default function TradeExpertise() {
  return (
    <section className="section-shell relative overflow-hidden bg-[radial-gradient(circle_at_10%_20%,#fbf7f7_0%,#ffffff_50%,#f7f1f1_100%)] lg:min-h-[823px]">
      <SectionGlow />
      <div className="relative z-10">
        <SectionHeading
          label="Trade Expertise"
          labelGap={false}
          title={
            <>
              <span className="text-[var(--brand-black)]">5 Years of International</span>
              <span className="text-[var(--brand-red)]"> Trade Mastery</span>
            </>
          }
          titleClassName="responsive-section-title mb-4 italic"
        />
        <p className="mb-12 max-w-4xl text-sm leading-relaxed sm:text-base">
          Our team has navigated trade compliance, customs procedures and freight logistics across 50+ countries — bringing institutional knowledge to every shipment we handle.
        </p>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            {skills.map(([name, percent]) => (
              <div key={name}>
                <div className="mb-2 flex items-center justify-between text-sm font-bold">
                  <span>{name}</span>
                  <strong>{percent}</strong>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-300">
                  <div className="h-full rounded-full bg-zinc-900" style={{ width: percent }} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <div className="grid w-full grid-cols-3 gap-1 rounded-sm bg-black/5 py-5">
              {tradeStats.map(([value, label]) => (
                <div key={label} className="flex min-w-0 flex-col items-center justify-center px-1 text-center">
                  <span className="text-2xl leading-none font-black sm:text-4xl">{value}</span>
                  <span className="mt-1.5 max-w-full break-words text-center text-[10px] leading-tight tracking-[0.12em] uppercase sm:text-xs lg:text-sm">{label}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {credentials.map(([Icon, title, detail]) => (
                <div key={title} className="flex items-center gap-4 rounded-sm bg-black/5 p-3">
                  <Icon aria-hidden="true" className="size-10 shrink-0 text-zinc-800 lg:size-16" />
                  <div>
                    <p className="text-sm font-bold lg:text-lg">{title}</p>
                    <p className="mt-0.5 text-xs lg:text-base">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h3 className="my-10 text-2xl font-black lg:text-5xl">Shipping Methods</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shipping.map(([Icon, name, detail, time]) => (
            <article key={name} className="flex items-center gap-4">
              <div className="relative flex h-[88px] w-[88px] shrink-0 items-center justify-center">
                <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 93 93" fill="none">
                  <rect x="1.5" y="1.5" width="90" height="90" rx="45" stroke="#111114" strokeWidth="3" strokeDasharray="19 19" />
                </svg>
                <Icon aria-hidden="true" className="relative size-8 stroke-[1.8]" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-base leading-tight">{name}</p>
                <p className="mt-1 max-w-32 text-xs leading-snug">{detail}</p>
                <p className="mt-1.5 text-sm font-bold text-[var(--brand-red)] lg:text-xl">{time}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
