import Image from "next/image";

const focusAreas = [
  ["Global Freight", "Air & Sea"],
  ["Industrial Supply", "Cargo Movement"],
  ["Middle East", "Trade Focus"],
  ["Auto Parts", "Secondary Support"],
] as const;

export default function AboutHero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--brand-hero)] pt-32 text-white lg:will-change-transform">
      <Image
        src="/images/warehouse.jpg"
        alt="Warehouse Background"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 z-10 bg-black/65" />

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 sm:px-12 lg:px-20">
        <div className="max-w-3xl pb-4">
          <h1 className="pt-2 font-poppins text-2xl leading-8 font-semibold tracking-tighter text-white uppercase sm:text-4xl sm:leading-10 md:text-5xl md:leading-none lg:text-7xl">
            The Story Behind Every Shipment
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-5 text-white/90">
            <strong className="text-[var(--brand-red)]">3QNEXTGEN</strong>, was
            built with one clear purpose — to make global trade movement
            simpler, faster, and more reliable for businesses. We specialize
            in air freight, sea freight, cargo coordination, and industrial
            supply movement across international markets, with a strong focus
            on the Middle East.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-8 text-center md:grid-cols-4 md:gap-12">
          {focusAreas.map(([title, detail]) => (
            <div key={title}>
              <p className="text-xl font-bold tracking-wide text-white sm:text-2xl">
                {title}
              </p>
              <p className="mt-1 text-[11px] font-bold tracking-wider text-white/80 uppercase sm:text-xs">
                {detail}
              </p>
            </div>
        ))}
        </div>
      </div>
    </section>
  );
}
