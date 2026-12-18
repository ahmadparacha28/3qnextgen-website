import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function FinalCta() {
  return (
    <section className="relative flex items-center overflow-hidden px-[5%] pt-4 pb-12 lg:min-h-[360px]">
      <Image src="/images/warehouse.jpg" alt="Warehouse Background" fill sizes="100vw" className="object-cover" />
      <div
        className="absolute inset-0 z-10 opacity-90"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(163, 29, 36, 0.95) 0%, rgba(138, 22, 28, 0.91) 100%)",
        }}
      />
      <div className="relative z-20 grid w-full items-center gap-y-12 text-white xl:grid-cols-[720px_1fr] xl:gap-x-28">
        <div>
          <p className="text-[14px] font-bold text-white">READY TO ORDER?</p>
          <h2 className="mt-3 text-[30px] font-black uppercase leading-[30px] tracking-[0.025em] md:text-[36px] md:leading-[36px]">
            <span className="block">GET A FREE QUOTE ON ANY</span>
            <span className="block">PART — WITHIN 24 HOURS</span>
          </h2>
          <p className="mt-4 max-w-[720px] text-[15px] leading-[24px]">
            Whether you need 1 unit or a full container — our sourcing team responds fast with competitive pricing, availability, and shipping options. No obligation. No delays.
          </p>
        </div>
        <div>
          <div className="flex flex-col gap-4 sm:flex-row xl:flex-col">
            <Link href="/request-for-quote" className="cta-button inline-flex h-14 w-full max-w-[360px] self-start items-center justify-center gap-2 bg-zinc-900 px-6 font-medium tracking-normal transition-colors hover:bg-zinc-800">
              <span className="cta-button-label">Submit An FRQ</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
            <a href="tel:+18003QPARTS" className="cta-button inline-flex h-14 w-full max-w-[360px] self-start items-center justify-center border border-white/20 bg-white/10 px-6 font-medium tracking-normal transition-colors hover:bg-white/15">
              <span className="cta-button-label">Call Us Now</span>
            </a>
          </div>
          <ul className="mt-5 space-y-2.5 pl-4 text-xs font-medium text-white opacity-90 sm:pl-8 sm:text-sm lg:pl-0">
            <li className="flex items-center">
              <Check className="mr-2 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />
              <span>Response within 24 hours</span>
            </li>
            <li className="flex items-center">
              <Check className="mr-2 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />
              <span>No minimum order quantity</span>
            </li>
            <li className="flex items-center">
              <Check className="mr-2 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden="true" />
              <span>Worldwide delivery</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
