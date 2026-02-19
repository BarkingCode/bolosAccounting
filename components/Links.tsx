"use client";

import { useEffect, useRef } from "react";

const links = [
  { name: "Business Development Bank of Canada", url: "https://www.bdc.ca/en" },
  { name: "Canada Business Service Centres", url: "http://www.cbsc.org/" },
  { name: "Canada Revenue Agency", url: "https://www.canada.ca/en/revenue-agency/cra-canada.html" },
  { name: "Ontario Ministry of Finance", url: "https://www.ontario.ca/page/ministry-finance" },
  { name: "Income Tax Act", url: "https://laws.justice.gc.ca/en/i-3.3/64941.html" },
  { name: "Workplace Safety & Insurance Board", url: "https://www.wsib.ca/en" },
  { name: "Alberta Tax Information", url: "https://www.alberta.ca/treasury-board-and-finance.aspx" },
  { name: "Ontario Government", url: "https://www.ontario.ca/" },
  { name: "Ontario Tax Information", url: "https://www.fin.gov.on.ca/" },
  { name: "Industry Canada", url: "http://www.ic.gc.ca/Intro.html" },
  { name: "Citizenship and Immigration Canada", url: "https://www.cic.gc.ca/" },
  { name: "Corporations Canada", url: "http://corporationscanada.ic.gc.ca/" },
  { name: "Bank of Canada", url: "https://www.bankofcanada.ca/" },
  { name: "Turkish Embassy", url: "http://www.turkishembassy.com/" },
  { name: "Government of Canada – Turkish Embassy", url: "http://www.canadainternational.gc.ca/turkey-turquie/" },
];

export default function Links() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="links" ref={ref} className="section-padding bg-cream">
      <div className="container-site">
        <div className="mb-16">
          <p className="fade-in text-sm font-medium tracking-[0.2em] uppercase text-teal-600/50 mb-4">
            Resources
          </p>
          <h2 className="fade-in" style={{ transitionDelay: "0.1s" }}>
            Useful Links
          </h2>
          <p
            className="fade-in text-teal-800/45 mt-4 max-w-lg"
            style={{ transitionDelay: "0.15s" }}
          >
            Quick access to Canadian government agencies, tax resources, and
            business services.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="fade-in group flex items-center justify-between gap-3 p-4 bg-white rounded-xl border border-teal-100/60 hover:border-teal-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
              style={{ transitionDelay: `${Math.min(i * 0.03, 0.4)}s` }}
            >
              <span className="text-sm text-teal-800/70 group-hover:text-teal-900 transition-colors leading-snug">
                {link.name}
              </span>
              <svg
                className="w-3.5 h-3.5 text-teal-300 flex-shrink-0 group-hover:text-teal-500 transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
