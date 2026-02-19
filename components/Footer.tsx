import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Links", href: "#links" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Bookkeeping",
  "Personal Tax Returns (T1)",
  "Corporate Tax Returns (T2)",
  "WSIB Registration",
  "GST & Payroll",
  "Notice of Objection",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background:
          "linear-gradient(180deg, hsl(194,100%,8%) 0%, hsl(194,100%,5%) 100%)",
      }}
    >
      {/* Main footer content */}
      <div className="container-wide py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/logo.jpg"
                  alt="Bolos Accounting Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-display text-white font-bold text-lg leading-tight">
                  Bolos Accounting
                </div>
                <div
                  className="text-xs font-medium tracking-[0.2em] uppercase"
                  style={{ color: "hsl(194,100%,55%)", opacity: 0.7 }}
                >
                  Est. 2007
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Expert bookkeeping and tax services for small and medium-sized
              businesses in Ontario and Alberta. We do it right — every time.
            </p>
            <div className="flex gap-3">
              <a
                href="tel:4166540794"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "hsl(194,100%,22%)",
                  color: "white",
                  fontFamily: "var(--font-outfit), sans-serif",
                }}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (416) 654-0794
              </a>
              <a
                href="mailto:info@bolosaccounting.com"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  fontFamily: "var(--font-outfit), sans-serif",
                }}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Us
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
              style={{ color: "hsl(194,100%,55%)", fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
              style={{ color: "hsl(194,100%,55%)", fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span
                    className="text-sm"
                    style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="container-wide py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{
              color: "rgba(255,255,255,0.3)",
              fontFamily: "var(--font-outfit), sans-serif",
            }}
          >
            © {currentYear} Bolos Accounting. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{
              color: "rgba(255,255,255,0.25)",
              fontFamily: "var(--font-outfit), sans-serif",
            }}
          >
            Built by{" "}
            <a
              href="https://barkingstudio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Barking Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
