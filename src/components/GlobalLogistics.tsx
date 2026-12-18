import SectionHeading from "./SectionHeading";
import { Globe2, Plane, Ship, Truck, TrainFront, Warehouse, Factory, CarFront, PackageCheck, Container } from "lucide-react";

const icons = [Plane, Ship, Truck, Globe2, Warehouse, TrainFront, Factory, CarFront, PackageCheck, Container];
const rows = [
  Array.from({ length: 4 }, () => icons.slice(0, 6)).flat(),
  [...icons, ...icons],
];

export default function GlobalLogistics() {
  return (
    <section className="relative overflow-hidden bg-[var(--brand-black)] pt-16 pb-12 lg:min-h-[672px]">
      <div className="px-[5%]">
        <SectionHeading
          label="Global Logistics Coverage"
          labelDark
          title="AIR & SEA FREIGHT SOLUTIONS FOR INDUSTRIAL SUPPLY"
          titleClassName="max-w-[800px] text-white"
        />
      </div>
      <div className="mt-16 flex w-full flex-col gap-8">
        {rows.map((row, rowIndex) => {
          const track = [...row, ...row];

          return (
            <div
              key={rowIndex}
              className="relative w-full overflow-hidden bg-[#8c1822] py-4 shadow-lg"
            >
              <div className="animate-marquee-left flex h-[120px] w-max items-center gap-4 px-2 whitespace-nowrap lg:gap-32" aria-hidden="true">
                {track.map((Icon, iconIndex) => (
                  <div
                    key={`${rowIndex}-${iconIndex}`}
                    className="flex min-w-[120px] shrink-0 items-center justify-center transition-transform duration-200 hover:scale-110"
                  >
                    <Icon className="h-14 w-auto text-white lg:h-[120px]" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
