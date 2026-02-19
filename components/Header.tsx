"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Links", href: "#links" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-teal-100/50"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#home");
            }}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
              <Image
                src="/logo.jpg"
                alt="Bolos Accounting Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className={`hidden sm:block transition-colors duration-300 ${scrolled ? "text-teal-900" : "text-white"}`}>
              <div className="font-display text-sm font-bold tracking-tight leading-tight">
                Bolos
              </div>
              <div className="font-body text-xs font-medium tracking-[0.2em] uppercase opacity-70">
                Accounting
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className={`nav-link px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-lg ${
                    activeSection === link.href.slice(1)
                      ? scrolled
                        ? "text-teal-800"
                        : "text-white"
                      : scrolled
                      ? "text-teal-700/70 hover:text-teal-800"
                      : "text-white/70 hover:text-white"
                  }`}
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + Mobile menu */}
          <div className="flex items-center gap-3">
            <a
              href="tel:4166540794"
              className={`hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? "bg-teal-800 text-white hover:bg-teal-900"
                  : "bg-white/15 text-white border border-white/30 hover:bg-white/25"
              }`}
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (416) 654-0794
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg transition-colors ${
                scrolled ? "text-teal-800" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-white/98 backdrop-blur-md border-t border-teal-100`}
      >
        <ul className="container-wide py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="w-full text-left px-4 py-3 text-sm font-medium text-teal-800 hover:bg-teal-50 rounded-lg transition-colors"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="tel:4166540794"
              className="block w-full text-center px-4 py-3 bg-teal-800 text-white text-sm font-semibold rounded-full"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Call (416) 654-0794
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
