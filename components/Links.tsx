"use client";

import { useEffect, useRef } from "react";

const links = [
  {
    name: "Business Development Bank of Canada",
    url: "https://www.bdc.ca/en",
    category: "Business",
  },
  {
    name: "Canada Business Service Centres",
    url: "http://www.cbsc.org/",
    category: "Business",
  },
  {
    name: "Canada Customs and Revenue Agency",
    url: "https://www.canada.ca/en/revenue-agency/cra-canada.html",
    category: "Tax",
  },
  {
    name: "Canadian Business – Ontario Service Centres",
    url: "http://www.cbsc.org/eng/",
    category: "Business",
  },
  {
    name: "Ontario Ministry of Finance",
    url: "https://www.ontario.ca/page/ministry-finance",
    category: "Government",
  },
  {
    name: "Income Tax Act",
    url: "https://laws.justice.gc.ca/en/i-3.3/64941.html",
    category: "Legal",
  },
  {
    name: "Workplace Safety & Insurance Board",
    url: "https://www.wsib.ca/en",
    category: "WSIB",
  },
  {
    name: "Canada Revenue Agency",
    url: "https://www.canada.ca/en/revenue-agency/cra-canada.html",
    category: "Tax",
  },
  {
    name: "Alberta Tax Information",
    url: "https://www.alberta.ca/treasury-board-and-finance.aspx",
    category: "Government",
  },
  {
    name: "Ontario Government",
    url: "https://www.ontario.ca/",
    category: "Government",
  },
  {
    name: "Ontario Tax Information",
    url: "https://www.fin.gov.on.ca/",
    category: "Tax",
  },
  {
    name: "Industry Canada",
    url: "http://www.ic.gc.ca/Intro.html",
    category: "Business",
  },
  {
    name: "Citizenship and Immigration Canada",
    url: "https://www.cic.gc.ca/",
    category: "Government",
  },
  {
    name: "Corporations Canada",
    url: "http://corporationscanada.ic.gc.ca/",
    category: "Business",
  },
  {
    name: "Bank of Canada",
    url: "https://www.bankofcanada.ca/",
    category: "Finance",
  },
  {
    name: "Turkish Embassy",
    url: "http://www.turkishembassy.com/",
    category: "Embassy",
  },
  {
    name: "Government of Canada – Turkish Embassy",
    url: "http://www.canadainternational.gc.ca/turkey-turquie/",
    category: "Embassy",
  },
];

const categoryColors: Record<string, string> = {
  Business: "hsl(194, 100%, 22%)",
  Tax: "hsl(345, 65%, 25%)",
  Government: "hsl(194, 100%, 18%)",
  Legal: "hsl(194, 100%, 28%)",
  WSIB: "hsl(345, 65%, 30%)",
  Finance: "hsl(194, 100%, 15%)",
  Embassy: "hsl(194, 60%, 40%)",
};

export default function Links() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="links"
      ref={sectionRef}
      className="py-28"
      style={{ background: "hsl(194,100%,96%)" }}
    >
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16">
          <div className="reveal">
            <span className="section-label text-teal-700/60 mb-4 inline-flex items-center gap-3">
              <span className="deco-line" style={{ background: "hsl(194,100%,22%)" }} />
              Resources
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-3">
            <h2 className="reveal text-teal-900" style={{ transitionDelay: "0.1s" }}>
              Useful Links
            </h2>
            <p
              className="reveal md:max-w-xs text-teal-700/65 text-sm leading-relaxed md:pb-2"
              style={{ transitionDelay: "0.2s" }}
            >
              Quick access to Canadian government agencies, tax resources, and
              business services.
            </p>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group flex items-center justify-between p-4 bg-white rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              style={{
                border: "1px solid hsl(194,100%,85%)",
                transitionDelay: `${Math.min(index * 0.04, 0.4)}s`,
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: (categoryColors[link.category] || categoryColors.Business) + "15",
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: categoryColors[link.category] || categoryColors.Business }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-teal-800 truncate leading-tight mb-0.5">
                    {link.name}
                  </p>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: (categoryColors[link.category] || categoryColors.Business) + "15",
                      color: categoryColors[link.category] || categoryColors.Business,
                    }}
                  >
                    {link.category}
                  </span>
                </div>
              </div>
              <svg
                className="w-4 h-4 text-teal-400 flex-shrink-0 ml-2 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
