import Image from "next/image";
import { Send } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Country = "india" | "ksa" | "uk" | "australia";

type QuoteField = {
  id: string;
  label: string;
  placeholder: string;
};

const fieldRows: QuoteField[][] = [
  [
    { id: "name", label: "Full Name", placeholder: "Your Full Name" },
    {
      id: "company",
      label: "Company Name",
      placeholder: "Your Company Name (Optional)",
    },
  ],
  [
    { id: "email", label: "Email Address", placeholder: "Your Email Address" },
    {
      id: "phone",
      label: "Phone / WhatsApp",
      placeholder: "Your Phone Number",
    },
  ],
  [
    {
      id: "destination",
      label: "Destination",
      placeholder: "United Arab Emirates",
    },
    {
      id: "quantity",
      label: "Estimated Quantity",
      placeholder: "500 Units / Full Container Load",
    },
  ],
];

const locations: {
  country: Country;
  name: string;
  top: string;
  left: string;
}[] = [
  { country: "india", name: "India", top: "46.25%", left: "72.22%" },
  { country: "ksa", name: "KSA", top: "46.25%", left: "48.9%" },
  { country: "uk", name: "UK", top: "30.54%", left: "47.24%" },
  { country: "australia", name: "Australia", top: "91.26%", left: "90.54%" },
];

const labelClassName =
  "mt-2 mb-2 block text-[11px] font-bold tracking-wider text-white uppercase";
const fieldClassName =
  "w-full rounded-sm border border-zinc-700/50 bg-[#2a2e37] px-4 py-3 text-sm text-white placeholder-zinc-300 transition-colors focus:border-red-500 focus:outline-none";

function CountryFlag({ country }: { country: Country }) {
  return (
    <div
      className="relative size-6 shrink-0 overflow-hidden rounded-full border border-zinc-200 shadow-md lg:size-10"
      aria-hidden="true"
    >
      {country === "india" && (
        <Image
          src="/images/india-flag.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 40px, 24px"
          className="object-cover"
        />
      )}
      {country === "ksa" && (
        <Image
          src="/images/KSA-flag.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 40px, 24px"
          className="object-cover"
        />
      )}
      {country === "uk" && (
        <svg
          viewBox="0 0 60 30"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect width="60" height="30" fill="#012169" />
          <path
            d="M0,0 L60,30 M60,0 L0,30"
            stroke="#fff"
            strokeWidth="6"
          />
          <path
            d="M0,0 L60,30 M60,0 L0,30"
            stroke="#C8102E"
            strokeWidth="4"
          />
          <path
            d="M30,0 L30,30 M0,15 L60,15"
            stroke="#fff"
            strokeWidth="10"
          />
          <path
            d="M30,0 L30,30 M0,15 L60,15"
            stroke="#C8102E"
            strokeWidth="6"
          />
        </svg>
      )}
      {country === "australia" && (
        <svg
          viewBox="0 0 120 60"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <rect width="120" height="60" fill="#00008b" />
          <g>
            <rect width="60" height="30" fill="#012169" />
            <path
              d="M0,0 L60,30 M60,0 L0,30"
              stroke="#fff"
              strokeWidth="6"
            />
            <path
              d="M0,0 L60,30 M60,0 L0,30"
              stroke="#C8102E"
              strokeWidth="4"
            />
            <path
              d="M30,0 L30,30 M0,15 L60,15"
              stroke="#fff"
              strokeWidth="10"
            />
            <path
              d="M30,0 L30,30 M0,15 L60,15"
              stroke="#C8102E"
              strokeWidth="6"
            />
          </g>
          <path
            d="M30 38 32.5 43H38l-4.5 3.5 2 5.5-5.5-3.5-5.5 3.5 2-5.5-4.5-3.5h5.5z"
            fill="#fff"
          />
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

export default function Contact() {
  return (
    <section className="overflow-hidden bg-[var(--brand-background)] px-[5%] py-12 lg:min-h-[1022px]">
      <SectionHeading
        label="Get In Touch"
        labelGap={false}
        title={
          <>
            Request A <span className="text-[var(--brand-red)]">Free</span> Parts
            Quote
          </>
        }
        titleClassName="mt-4 italic"
      />

      <div className="relative mt-6 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <div className="rounded-sm border border-white/5 bg-[#1d2026] p-6 shadow-2xl sm:p-10">
            <form className="space-y-4">
              {fieldRows.map((row) => (
                <div
                  key={row[0].id}
                  className="grid grid-cols-1 gap-x-4 sm:grid-cols-2"
                >
                  {row.map((field) => (
                    <div key={field.id} className="flex flex-col">
                      <label htmlFor={field.id} className={labelClassName}>
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        name={field.id}
                        type="text"
                        placeholder={field.placeholder}
                        className={fieldClassName}
                      />
                    </div>
                  ))}
                </div>
              ))}

              <div className="flex flex-col">
                <label
                  htmlFor="description"
                  className="mt-2 mb-2 block text-[11px] font-bold tracking-wider text-white uppercase"
                >
                  Part Number / Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="List your part numbers, OEM codes, or describe the parts you need..."
                  className={`${fieldClassName} h-[106px] resize-y`}
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="notes"
                  className="mt-2 mb-2 block text-[11px] font-bold tracking-wider text-white uppercase"
                >
                  Additional Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  placeholder="Preferred brands, delivery timeline, shipping method..."
                  className={`${fieldClassName} h-[106px] resize-y`}
                />
              </div>

              <button
                type="submit"
                className="mx-auto mt-8 flex h-[52px] w-full max-w-2xl cursor-pointer items-center justify-center bg-red-500 py-4 text-sm font-bold tracking-widest text-white shadow-lg transition-colors duration-150 hover:bg-[var(--brand-red)] active:bg-[var(--brand-red)] disabled:cursor-not-allowed disabled:bg-zinc-700"
              >
                <Send className="mr-2.5 size-5" aria-hidden="true" />
                Submit Quote Request
              </button>
              <p className="text-[11px] leading-relaxed text-[var(--brand-background)] text-center select-none">
                We respond within 24 business hours. Your data is kept
                confidential.
              </p>
            </form>
          </div>
        </div>

        <div className="relative z-0 flex w-full items-center justify-center lg:absolute lg:top-1/2 lg:right-0 lg:col-span-5 lg:w-[46%] lg:-translate-y-1/2">
          <Image
            src="/images/global-map.svg"
            alt="Global locations map"
            width={781}
            height={717}
            className="h-auto w-full select-none"
          />
          {locations.map((location) => (
            <div
              key={location.country}
              className={`absolute -translate-x-[calc(50%+2px)] -translate-y-[calc(100%+11px)] ${
                location.country === "australia"
                  ? "max-[376px]:-translate-x-[calc(50%+24px)]"
                  : ""
              }`}
              style={{ top: location.top, left: location.left }}
            >
              <div className="relative flex min-w-16 items-center gap-2 rounded-sm bg-white p-2 shadow-xl lg:min-w-25">
                <CountryFlag country={location.country} />
                <span className="text-sm font-bold text-[var(--brand-black)] select-none">
                  {location.name}
                </span>
                <div className="absolute top-full left-1/2 h-0 w-0 -translate-x-1/2 border-t-[6px] border-r-[6px] border-l-[6px] border-t-white border-r-transparent border-l-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
