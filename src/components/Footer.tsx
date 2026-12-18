import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const companyLinks = [
  { label: "About 3QNEXTGEN", href: "/about-us" },
  { label: "Global Network", href: "/global-network" },
  { label: "Blogs", href: "/blogs" },
];

const serviceLinks = [
  { label: "Automobile Spare Parts", href: "/automobile-spare-parts" },
  { label: "Logistic Solutions", href: "/logistic-solutions" },
  { label: "Import & Export", href: "/imports-and-exports" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Export Compliance", href: "/export-compliance" },
];

const columnHeadingClass =
  "text-[11px] font-bold tracking-widest text-white uppercase";
const footerLinkClass =
  "text-[13px] transition-colors duration-150 hover:text-red-500";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-[5%] pt-12 text-[var(--brand-on-black)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[#0d0f13]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 opacity-25"
      >
        <Image
          src="/images/Footer/footer-image.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(13, 15, 19, 0.75) 0%, rgba(9, 10, 13, 0.9) 100%)",
        }}
      />

      <div className="grid grid-cols-1 gap-10 border-b border-zinc-800/80 pb-8 md:grid-cols-2 md:gap-12 lg:grid-cols-12 lg:gap-x-16">
        <div className="space-y-6 lg:col-span-4">
          <Image
            src="/images/footer-logo.svg"
            alt="3Q NextGen"
            width={200}
            height={169}
            className="h-40 w-auto"
          />
          <p className="max-w-sm text-sm leading-relaxed">
            Your trusted global partner for automobile spare parts import &amp;
            export. Serving distributors, wholesalers, and workshops in 50+
            countries since 2009.
          </p>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <h2 className={columnHeadingClass}>Company</h2>
          <ul className="space-y-2.5">
            {companyLinks.map(({ label, href }) => (
              <li key={label}>
                <Link className={footerLinkClass} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <h2 className={columnHeadingClass}>Services</h2>
          <ul className="space-y-2.5">
            {serviceLinks.map(({ label, href }) => (
              <li key={label}>
                <Link className={footerLinkClass} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <h2 className={columnHeadingClass}>Contact</h2>
          <address className="space-y-3 not-italic">
            <div className="flex items-center gap-3">
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
              <a
                className="whitespace-nowrap text-sm font-bold tracking-wide"
                href="tel:+12025550147"
              >
                +1 (202) 555-0147
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
              <a
                className="whitespace-nowrap text-sm tracking-wide transition-colors duration-150 hover:text-red-500"
                href="mailto:contact@example.com"
              >
                contact@example.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap text-sm tracking-wide">
                India, KSA, UK, Aus
              </span>
            </div>
          </address>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 pt-8 pb-8 text-[11px] font-medium tracking-widest md:flex-row">
        <p>© 2026 3QNEXTGEN Global Trade LLC. All rights reserved.</p>
        <nav aria-label="Legal">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalLinks.map(({ label, href }) => (
              <li key={label}>
                <Link
                  className="transition-colors duration-150 hover:text-white"
                  href={href}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
