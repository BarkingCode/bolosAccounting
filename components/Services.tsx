"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    title: "Bookkeeping",
    description:
      "Expert bookkeeping services for small and medium-sized businesses across Ontario and Alberta. We visit Toronto-based clients regularly; out-of-town clients may send documents by mail.",
    items: [
      "Regular Toronto client visits",
      "Remote bookkeeping available",
      "Small & medium business focus",
      "Ontario & Alberta coverage",
    ],
  },
  {
    title: "Personal Tax Returns (T1)",
    description:
      "For individuals, self-employed persons, commissioned salespersons, sole proprietors, or business partnerships.",
  },
  {
    title: "Corporate Tax Returns (T2)",
    description:
      "For small and medium-sized businesses, family businesses, professionals, and other corporations.",
  },
  {
    title: "WSIB",
    description: "Comprehensive WSIB services to keep your business compliant.",
    items: [
      "Employer & self-employed registration",
      "Quarterly premium calculations",
    ],
  },
  {
    title: "GST & Payroll",
    description:
      "End-to-end GST and payroll management so you can focus on running your business.",
    items: ["Calculation & preparation", "Form filing", "Payment processing"],
  },
  {
    title: "Notice of Objection",
    description:
      "Filing official notices of objection for GST, personal tax, and business tax matters.",
  },
];

export default function Services() {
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
    <section id="services" ref={ref} className="section-padding bg-white">
      <div className="container-site">
        {/* Header */}
        <div className="mb-20">
          <p
            className="fade-in text-sm font-medium tracking-[0.2em] uppercase text-teal-600/50 mb-4"
          >
            What We Do
          </p>
          <h2 className="fade-in" style={{ transitionDelay: "0.1s" }}>
            Services
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-teal-100/50 rounded-2xl overflow-hidden border border-teal-100/60">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="fade-in bg-white p-8 md:p-10 group hover:bg-cream transition-colors duration-500"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="text-xs font-mono text-teal-400/60 mb-4">
                {String(i + 1).padStart(2, "0")}
              </div>

              <h3 className="font-display text-teal-900 mb-4 text-lg">
                {service.title}
              </h3>

              <p className="text-sm text-teal-800/45 leading-relaxed mb-4">
                {service.description}
              </p>

              {service.items && (
                <ul className="space-y-2 mt-4 pt-4 border-t border-teal-100/60">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-teal-700/50 flex items-start gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-burgundy/40 mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
