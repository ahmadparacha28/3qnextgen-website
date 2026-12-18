import Image from "next/image";
import Link from "next/link";

const stats = [
  ["50+", "Countries Served"],
  ["200+", "Parts in Catalog"],
  ["5+", "Years of Industry Experience"],
  ["10,000+", "Shipments Delivered"],
] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--brand-hero)] pt-32 text-white lg:will-change-transform">
      <Image
        src="/images/warehouse.jpg"
        alt="Hero Image"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex w-full max-w-[896px] flex-1 flex-col items-center justify-center px-5 text-center">
        <h1 className="heading w-full text-[24px] leading-[30px] normal-case text-white md:text-[36px] md:leading-[45px] lg:text-[48px] lg:leading-[60px]">
          Comprehensive Solutions for Every Business Need
        </h1>
        <p className="mt-6 max-w-[1000px] text-[16px] leading-[26px] text-white md:text-[20px] md:leading-[32px]">
          From Air and Sea Freight to Auto Spare Parts Distribution, <strong>3QNEXTGEN</strong> provides end-to-end logistics solutions that keep your supply chain moving efficiently across global markets.
        </p>
        <Link
          href="/contact-us"
          className="mt-8 inline-flex h-16 w-full max-w-[256px] items-center justify-center rounded-[4px] bg-[var(--brand-red)] px-8 text-[14px] font-black uppercase italic tracking-widest text-white"
        >
          Get Free Quote
        </Link>
      </div>

      <div className="relative z-10 grid w-full grid-cols-2 px-[5%] pb-10 sm:grid-cols-4 md:pb-12">
        {stats.map(([value, label]) => (
          <div key={label} className="text-center">
            <div className="text-[32px] font-bold leading-tight text-white md:text-[48px]">{value}</div>
            <div className="mt-1 text-[14px] md:text-[18px]">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
