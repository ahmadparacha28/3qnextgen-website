"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type HeaderNavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const links: HeaderNavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "/products",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Global Network", href: "/global-network" },
    ],
  },
  { label: "Industries", href: "/industries" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/all-services" },
      { label: "Automobile Spare Parts", href: "/automobile-spare-parts" },
      { label: "Logistic Solutions", href: "/logistic-solutions" },
      { label: "Imports & Exports", href: "/imports-and-exports" },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  { label: "RFQ", href: "/request-for-quote" },
];

const navigationShape = {
  clipPath: "polygon(0 0, 100% 0, 88% 100%, 12% 100%)",
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileDropdowns, setMobileDropdowns] = useState<
    Record<string, boolean>
  >({});
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobileMenu = useCallback(() => {
    setOpen(false);
    setMobileDropdowns({});
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 0);

      if (currentScrollY === 0 || currentScrollY < previousScrollY) {
        setVisible(true);
      } else if (currentScrollY > previousScrollY) {
        setVisible(false);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobileMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMobileMenu]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-[5%] transition-all duration-300 ease-in-out ${
        visible || open ? "translate-y-0" : "-translate-y-full"
      } ${scrolled ? "py-3" : "py-6"}`}
    >
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="3QNextGen home"
          className="block h-20 w-20 shrink-0"
        >
          <Image
            src="/images/logo.svg"
            alt="Logo"
            width={80}
            height={80}
            className="h-full w-full"
            priority
          />
        </Link>

        <nav
          className="relative hidden max-w-[800px] flex-1 lg:block"
          aria-label="Primary navigation"
        >
          <div className="relative flex h-20 items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 border-t border-white/20 bg-black/50 backdrop-blur-md"
              style={navigationShape}
            />
            <ul className="relative z-10 flex w-full items-center justify-center gap-6 lg:gap-8">
              {links.map(({ label, href, children }) => {
                const submenuId = `nav-${label.toLowerCase()}-submenu`;

                return (
                  <li
                    key={label}
                    className={`relative py-4 ${children ? "group" : ""}`}
                  >
                    <Link
                      href={href}
                      aria-haspopup={children ? true : undefined}
                      aria-controls={children ? submenuId : undefined}
                      className={`relative flex items-center gap-1.5 py-2 text-[12px] font-black tracking-widest uppercase italic transition-colors duration-150 lg:text-[13px] ${
                        label === "Home"
                          ? "text-[var(--brand-red)]"
                          : "text-[var(--brand-background)] hover:text-[var(--brand-red)]"
                      }`}
                    >
                      {label}
                      {children && (
                        <ChevronDown
                          aria-hidden="true"
                          className="h-2.5 w-2.5"
                          strokeWidth={1.5}
                        />
                      )}
                    </Link>

                    {children && (
                      <div className="absolute top-[95%] left-1/2 z-50 hidden w-[240px] -translate-x-1/2 pt-4 group-hover:block group-focus-within:block">
                        <ul
                          id={submenuId}
                          aria-label={`${label} submenu`}
                          className="relative z-10 flex flex-col bg-black/50 text-center backdrop-blur-md select-none"
                          style={navigationShape}
                        >
                          {children.map((child) => (
                            <li
                              key={child.href}
                              className="border-t-[1.5px] border-white/20 py-1"
                            >
                              <Link
                                href={child.href}
                                className="block py-3 text-[11px] font-bold tracking-widest text-[var(--brand-on-black)] uppercase italic transition-colors hover:text-white lg:text-xs"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center rounded-sm border border-white/20 bg-black/50 px-7 py-3 text-[12px] font-black tracking-widest text-white uppercase backdrop-blur-md transition-all duration-200 hover:bg-white/15 hover:text-[var(--brand-red)] active:bg-white/5 lg:text-[13px]"
          >
            Contact Us
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={open ? "Close menu" : "Toggle menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => (open ? closeMobileMenu() : setOpen(true))}
          className="flex h-12 w-12 items-center justify-center text-white lg:hidden"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      <button
        type="button"
        aria-label="Close mobile navigation"
        aria-hidden={!open}
        inert={!open}
        onClick={closeMobileMenu}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[70] h-dvh w-[min(85vw,360px)] overflow-y-auto bg-[#1d2026] px-6 py-6 shadow-2xl transition-transform duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-sm font-bold tracking-widest text-white uppercase">
            Menu
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close menu"
            onClick={closeMobileMenu}
            className="flex h-10 w-10 items-center justify-center rounded-sm text-white transition-colors hover:bg-white/10"
          >
            <X aria-hidden="true" size={24} />
          </button>
        </div>
          <ul className="space-y-1">
            {links.map(({ label, href, children }) => {
              const submenuId = `mobile-nav-${label.toLowerCase()}-submenu`;
              const submenuOpen = mobileDropdowns[label] ?? false;

              return (
                <li key={label} className={children ? "space-y-1" : undefined}>
                  {children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={submenuOpen}
                        aria-controls={submenuId}
                        onClick={() =>
                          setMobileDropdowns((current) => ({
                            ...current,
                            [label]: !current[label],
                          }))
                        }
                        className="flex w-full cursor-pointer items-center justify-between rounded-sm px-3 py-3 text-sm font-bold tracking-widest text-[var(--brand-on-black)] uppercase italic transition-colors hover:bg-white/5 hover:text-white"
                      >
                        <span className="flex items-center gap-1.5">
                          {label}
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-2.5 w-2.5 transition-transform ${
                              submenuOpen ? "rotate-180" : ""
                            }`}
                            strokeWidth={1.5}
                          />
                        </span>
                      </button>
                      {submenuOpen && (
                        <ul
                          id={submenuId}
                          className="space-y-1 rounded-sm bg-black/50 py-2 pl-6 backdrop-blur-md"
                        >
                          {children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={closeMobileMenu}
                                className="block py-2 text-xs font-bold tracking-wider text-[var(--brand-on-black)] uppercase italic hover:text-white"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={href}
                      onClick={closeMobileMenu}
                      className="flex w-full items-center justify-between rounded-sm px-3 py-3 text-sm font-bold tracking-widest text-[var(--brand-on-black)] uppercase italic transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6 border-t border-white/10 pt-5">
            <Link
              href="/contact-us"
              onClick={closeMobileMenu}
              className="flex w-full items-center justify-center rounded-sm border border-white/20 bg-black/50 py-3 text-sm font-bold tracking-widest text-white uppercase backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-black"
            >
              Contact Us
            </Link>
          </div>
      </nav>
    </header>
  );
}
