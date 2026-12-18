import Image from "next/image";
import { Clock3, MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SectionGlow from "@/components/SectionGlow";

type Country = "india" | "ksa" | "uk" | "australia";

const locations: {
  country: Country;
  name: string;
  address: string;
  hours: string;
  top: string;
  left: string;
}[] = [
  {
    country: "india",
    name: "India",
    address:
      "Shop No. 29, United Arcade, Pillar No. 143, Attapur, K.V. Rangareddy, Rajendranagar, Telangana, India - 500048.",
    hours: "Mon-Fri: 9:00 AM – 5:00 PM GMT/UTC +5:30",
    top: "46.25%",
    left: "72.22%",
  },
  {
    country: "ksa",
    name: "KSA",
    address: "Fatima az Zahra street Eskan Dammam, Saudi Arabia 32236",
    hours: "Mon-Fri: 9:00 AM – 5:00 PM GMT/UTC +3",
    top: "46.25%",
    left: "48.9%",
  },
  {
    country: "uk",
    name: "UK",
    address:
      "3Q NextGen Hub Limited, 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ",
    hours: "Mon-Fri: 9:00 AM – 5:00 PM GMT/UTC +0",
    top: "30.54%",
    left: "47.24%",
  },
  {
    country: "australia",
    name: "Australia",
    address: "3Q NextGen Pvt Ltm, 753 Holt Street Surry Hills NSW 2010",
    hours: "Mon-Fri: 9:00 AM – 5:00 PM GMT/UTC +11",
    top: "91.26%",
    left: "90.54%",
  },
];

function CountryFlag({
  country,
  small = false,
}: {
  country: Country;
  small?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative shrink-0 overflow-hidden rounded-full border border-zinc-200 shadow-md ${
        small ? "size-6 lg:size-10" : "size-24 sm:size-28"
      }`}
    >
      {country === "india" && (
        <Image
          src="/images/india-flag.jpg"
          alt=""
          fill
          sizes={small ? "(min-width: 1024px) 40px, 24px" : "(min-width: 640px) 112px, 96px"}
          className="object-cover"
        />
      )}
      {country === "ksa" && (
        <Image
          src="/images/KSA-flag.png"
          alt=""
          fill
          sizes={small ? "(min-width: 1024px) 40px, 24px" : "(min-width: 640px) 112px, 96px"}
          className="object-cover"
        />
      )}
      {country === "uk" && (
        <svg viewBox="0 0 60 30" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
          <path d="M0 0 60 30M60 0 0 30" stroke="#c8102e" strokeWidth="4" />
          <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
        </svg>
      )}
      {country === "australia" && (
        <svg viewBox="0 0 120 60" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="120" height="60" fill="#00008b" />
          <rect width="60" height="30" fill="#012169" />
          <path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
          <path d="M0 0 60 30M60 0 0 30" stroke="#c8102e" strokeWidth="4" />
          <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
          <path d="m30 38 2.5 5H38l-4.5 3.5 2 5.5-5.5-3.5-5.5 3.5 2-5.5-4.5-3.5h5.5z" fill="#fff" />
          <g fill="#fff">
            <circle cx="90" cy="50" r="3" />
            <circle cx="75" cy="30" r="3" />
            <circle cx="90" cy="10" r="3" />
            <circle cx="105" cy="30" r="3" />
            <circle cx="95" cy="36" r="1.5" />
          </g>
        </svg>
      )}
    </div>
  );
}

export default function OperatingLocations() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(#f0d4d4_0%,#f5f0f0_40%,#fff_70%)] px-[5%] py-12 lg:min-h-[924px]">
      <SectionGlow />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="Where We Operate"
          title={
            <>
              Our <span className="text-[var(--brand-red)]">Global Presense</span>
            </>
          }
          titleClassName="mt-6 italic"
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base">
          Strategic offices and serving corridors. One global mission. Wherever
          your business is, <strong>3QNEXTGEN</strong> is ready to serve you.
        </p>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-6">
            {locations.map((location) => (
              <article
                key={location.country}
                className="flex items-center gap-4"
              >
                <CountryFlag country={location.country} />
                <div className="space-y-2 text-xs leading-relaxed text-zinc-700 sm:text-sm">
                  <p className="flex items-start gap-2">
                    <MapPin aria-hidden="true" className="mt-0.5 size-3 shrink-0" />
                    <span>{location.address}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Clock3 aria-hidden="true" className="mt-0.5 size-3 shrink-0" />
                    <span>{location.hours}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="relative mx-auto w-full max-w-[550px] lg:col-span-6">
            <Image
              src="/images/global-map.svg"
              alt="Map showing 3QNEXTGEN's global reach"
              width={781}
              height={717}
              className="h-auto w-full"
            />
            {locations.map((location) => (
              <div
                key={location.country}
                className="absolute -translate-x-[calc(50%+2px)] -translate-y-[calc(100%+11px)]"
                style={{ top: location.top, left: location.left }}
              >
                <div className="relative flex min-w-16 items-center gap-2 rounded-sm bg-white p-2 shadow-xl">
                  <div className="relative size-6 shrink-0 overflow-hidden rounded-full border border-zinc-200 lg:size-10">
                    <CountryFlag country={location.country} small />
                  </div>
                  <span className="text-xs font-bold text-[var(--brand-black)]">
                    {location.name}
                  </span>
                  <span className="absolute top-full left-1/2 h-0 w-0 -translate-x-1/2 border-t-[6px] border-r-[6px] border-l-[6px] border-t-white border-r-transparent border-l-transparent" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
