import Link from "next/link";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Fleet", href: "/fleet" },
  { label: "Membership", href: "/motor-club-membership" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const SECONDARY_LINKS = [
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-blue-gradient py-16 px-6">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-10">

        {/* Logo */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-bellefair text-brand-white text-5xl tracking-[0.25em] font-bold leading-none">
            IMC
          </span>
          <span
            className="text-xs tracking-[0.4em] uppercase font-semibold"
            style={{
              background: "var(--grad-brand-gold)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            RENTALS
          </span>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-7 text-brand-white">
          <a href="https://instagram.com" aria-label="Instagram" className="hover:text-brand-gold-1 transition-colors duration-200 motion-reduce:transition-none">
            <InstagramIcon />
          </a>
          <a href="https://facebook.com" aria-label="Facebook" className="hover:text-brand-gold-1 transition-colors duration-200 motion-reduce:transition-none">
            <FacebookIcon />
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-brand-gold-1 transition-colors duration-200 motion-reduce:transition-none">
            <LinkedInIcon />
          </a>
          <a href="https://x.com" aria-label="X (Twitter)" className="hover:text-brand-gold-1 transition-colors duration-200 motion-reduce:transition-none">
            <XIcon />
          </a>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="tel:+910000000000"
            className="border border-brand-white text-brand-white text-xs tracking-[0.2em] uppercase px-10 py-3 hover:bg-brand-white hover:text-brand-blue transition-colors duration-200 motion-reduce:transition-none"
          >
            Call Us
          </a>
          <a
            href="mailto:info@imcrentals.com"
            className="border border-brand-white text-brand-white text-xs tracking-[0.2em] uppercase px-10 py-3 hover:bg-brand-white hover:text-brand-blue transition-colors duration-200 motion-reduce:transition-none"
          >
            Email Us
          </a>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-brand-white/20" />

        {/* Nav links */}
        <div className="flex flex-col gap-3">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-brand-white text-xs tracking-wider underline underline-offset-2 hover:text-brand-gold-1 transition-colors duration-200 motion-reduce:transition-none"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {SECONDARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-brand-white text-xs tracking-wider underline underline-offset-2 hover:text-brand-gold-1 transition-colors duration-200 motion-reduce:transition-none"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Attribution */}
        <p className="text-brand-white/40 text-xs tracking-wider">
          Website and marketing managed by IUS Digital Solutions
        </p>
      </div>
    </footer>
  );
}
