"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const LOGO_SRC = "/logo.png";
const LOGO_ALT = "IMC Rentals";

const SERVICES_DROPDOWN = [
  { label: "Motor Club Membership", href: "/motor-club-membership" },
  { label: "Chauffeur Service", href: "/chauffeur-service" },
  { label: "Rental Membership", href: "/rental-membership" },
  { label: "Vehicle Consignment", href: "/vehicle-consignment-program" },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Nav link with a gold sliding-underline on hover/active.
 * Receives `scrolled` to flip between dark (light bg) and white (dark bg) text.
 */
function NavLink({ href, isActive, scrolled, children }) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative py-1 text-[13px] tracking-[0.14em] uppercase font-medium",
        "transition-colors duration-300 motion-reduce:transition-none",
        scrolled
          ? isActive ? "text-white" : "text-white/70 hover:text-white"
          : isActive ? "text-brand-blue" : "text-brand-blue/60 hover:text-brand-blue"
      )}
    >
      {children}
      {/* scaleX slide-in underline — GPU transform only */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-gold-gradient rounded-full",
          "origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        )}
      />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeT = useRef(null);

  /* Passive — never blocks main thread */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close everything on route change */
  useEffect(() => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const openServices = () => {
    if (closeT.current) clearTimeout(closeT.current);
    setServicesOpen(true);
  };
  const closeServices = () => {
    closeT.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const servicesIsActive = SERVICES_DROPDOWN.some((s) => pathname === s.href);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        "transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none",
        scrolled
          ? "bg-brand-blue shadow-[0_2px_28px_rgba(0,0,0,0.40)]"
          : "bg-transparent"
      )}
    >
      {/*
        Gradient scrim — only visible in transparent state.
        Hero bg is pearl/silver (very light), so a downward white veil creates
        a clean optical separation between nav and content without a hard edge.
        Uses opacity transition — GPU composited.
      */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 pointer-events-none",
          "bg-gradient-to-b from-white/55 via-white/20 to-transparent",
          "transition-opacity duration-300 motion-reduce:transition-none",
          scrolled ? "opacity-0" : "opacity-100"
        )}
      />

      {/* ── Main bar ──────────────────────────────────────────────── */}
      <div className="relative max-w-[90%] mx-auto px-6 lg:px-10 h-[86px] flex items-center justify-between gap-8">

        {/* Logo
            Transparent state: brightness-0 → white logo appears jet-black (readable on light hero).
            Scrolled state:    no filter     → white logo on brand-blue bg (standard).
            filter is GPU composited via transition-[filter].
        */}
        <Link
          href="/"
          className="flex items-center flex-shrink-0 select-none"
          aria-label="IMC Rentals — home"
        >
          <Image
            src={LOGO_SRC}
            alt={LOGO_ALT}
            width={160}
            height={56}
            priority
            className={cn(
              "h-14 md:h-[80px] w-auto",
              "transition-[filter] duration-300 motion-reduce:transition-none",
              !scrolled && "brightness-10"
            )}
            sizes="(max-width: 768px) 130px, 160px"
          />
        </Link>

        {/* ── Desktop nav ───────────────────────────────────────────── */}
        <nav
          className="hidden md:flex items-center gap-10 flex-1 justify-center"
          aria-label="Main navigation"
        >
          <NavLink href="/" isActive={pathname === "/"} scrolled={scrolled}>Home</NavLink>
          <NavLink href="/fleet" isActive={pathname === "/fleet"} scrolled={scrolled}>Fleet</NavLink>

          {/* Services with dropdown */}
          <div
            className="relative"
            onMouseEnter={openServices}
            onMouseLeave={closeServices}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              className={cn(
                "group relative py-1 flex items-center gap-1.5 text-[13px] tracking-[0.14em] uppercase font-medium",
                "transition-colors duration-300 motion-reduce:transition-none",
                scrolled
                  ? (servicesOpen || servicesIsActive ? "text-white" : "text-white/70 hover:text-white")
                  : (servicesOpen || servicesIsActive ? "text-brand-blue" : "text-brand-blue/60 hover:text-brand-blue")
              )}
            >
              Services
              <svg
                className={cn(
                  "w-[11px] h-[11px] transition-transform duration-200 motion-reduce:transition-none",
                  servicesOpen ? "rotate-180" : ""
                )}
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 3.5 5 6.5 8 3.5" />
              </svg>

              {/* Gold sliding underline */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-0 left-0 right-6 h-[1.5px] bg-brand-gold-gradient rounded-full",
                  "origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  servicesIsActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )}
              />
            </button>

            {/* Dropdown panel — always dark regardless of scroll state */}
            <div
              className={cn(
                "absolute left-1/2 -translate-x-1/2 top-full mt-5 w-[220px]",
                "bg-brand-blue border border-white/10",
                "shadow-[0_20px_56px_rgba(0,0,0,0.55)]",
                "py-1.5",
                "transition-[opacity,transform] duration-200 motion-reduce:transition-none",
                servicesOpen
                  ? "opacity-100 visible translate-y-0 pointer-events-auto"
                  : "opacity-0 invisible -translate-y-2 pointer-events-none"
              )}
            >
              {/* hover bridge so the mouse gap doesn't close the menu */}
              <div className="absolute -top-5 left-0 right-0 h-5" aria-hidden="true" />

              {SERVICES_DROPDOWN.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className={cn(
                    "block px-5 py-3 text-[12px] tracking-wide",
                    "transition-colors duration-150 motion-reduce:transition-none",
                    pathname === s.href
                      ? "text-white bg-white/8"
                      : "text-white/60 hover:text-white hover:bg-white/6"
                  )}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <NavLink href="/contact" isActive={pathname === "/contact"} scrolled={scrolled}>Contact</NavLink>
        </nav>

        {/* ── Call Us CTA ─────────────────────────────────────────── */}
        <a
          href="tel:+910000000000"
          className={cn(
            "hidden md:inline-flex items-center justify-center flex-shrink-0",
            "px-6 h-9 text-[11px] tracking-[0.18em] uppercase font-medium",
            "border transition-colors duration-300 motion-reduce:transition-none",
            scrolled
              ? "border-white/30 text-white/90 hover:border-white/70 hover:text-white"
              : "border-brand-blue/35 text-brand-blue hover:border-brand-blue hover:text-brand-blue"
          )}
        >
          Call Us
        </a>

        {/* ── Mobile hamburger ──────────────────────────────────────── */}
        <button
          className={cn(
            "md:hidden flex flex-col justify-center gap-[5px] p-1.5 flex-shrink-0",
            "transition-colors duration-300 motion-reduce:transition-none",
            scrolled ? "text-white" : "text-brand-blue"
          )}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          <span className={cn("block w-5 h-[1.5px] bg-current origin-center transition-transform duration-200 motion-reduce:transition-none", menuOpen ? "translate-y-[6.5px] rotate-45" : "")} />
          <span className={cn("block w-5 h-[1.5px] bg-current transition-opacity duration-200 motion-reduce:transition-none", menuOpen ? "opacity-0" : "")} />
          <span className={cn("block w-5 h-[1.5px] bg-current origin-center transition-transform duration-200 motion-reduce:transition-none", menuOpen ? "-translate-y-[6.5px] -rotate-45" : "")} />
        </button>
      </div>

      {/* Gold divider — fades in only when scrolled */}
      <div
        aria-hidden="true"
        className={cn(
          "relative h-px bg-brand-gold-gradient",
          "transition-opacity duration-300 motion-reduce:transition-none",
          scrolled ? "opacity-20" : "opacity-0"
        )}
      />

      {/* ── Mobile menu panel ─────────────────────────────────────── */}
      {menuOpen && (
        <div className="md:hidden bg-brand-blue border-t border-white/10 px-6 py-3 flex flex-col">
          {[{ label: "Home", href: "/" }, { label: "Fleet", href: "/fleet" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block px-1 py-3.5 text-[12px] tracking-[0.12em] uppercase font-medium border-b border-white/8",
                "transition-colors duration-150 motion-reduce:transition-none",
                pathname === item.href ? "text-white" : "text-white/65 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}

          {/* Services accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className={cn(
                "w-full flex items-center justify-between px-1 py-3.5",
                "text-[12px] tracking-[0.12em] uppercase font-medium border-b border-white/8",
                "transition-colors duration-150 motion-reduce:transition-none",
                servicesIsActive ? "text-white" : "text-white/65 hover:text-white"
              )}
            >
              Services
              <svg
                className={cn("w-3 h-3 transition-transform duration-200 motion-reduce:transition-none", mobileServicesOpen ? "rotate-180" : "")}
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 3.5 5 6.5 8 3.5" />
              </svg>
            </button>

            {mobileServicesOpen && (
              <div className="pl-4 py-1.5 flex flex-col border-b border-white/8">
                {SERVICES_DROPDOWN.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className={cn(
                      "block px-2 py-2.5 text-[11px] tracking-wide",
                      "transition-colors duration-150 motion-reduce:transition-none",
                      pathname === s.href ? "text-white" : "text-white/55 hover:text-white"
                    )}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={cn(
              "block px-1 py-3.5 text-[12px] tracking-[0.12em] uppercase font-medium border-b border-white/8",
              "transition-colors duration-150 motion-reduce:transition-none",
              pathname === "/contact" ? "text-white" : "text-white/65 hover:text-white"
            )}
          >
            Contact
          </Link>

          <div className="pt-4 pb-1">
            <a
              href="tel:+910000000000"
              className="flex items-center justify-center h-11 border border-white/25 text-white/85 text-[11px] tracking-[0.18em] uppercase hover:border-white/50 hover:text-white transition-colors duration-150 motion-reduce:transition-none"
            >
              Call Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
