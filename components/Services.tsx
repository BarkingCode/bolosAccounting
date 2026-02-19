"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    id: "01",
    title: "Bookkeeping",
    description:
      "Expert bookkeeping services for small and medium-sized businesses across Ontario and Alberta. We visit Toronto-based clients regularly; out-of-town clients may send documents by mail.",
    features: [
      "Regular Toronto client visits",
      "Remote bookkeeping available",
      "Small & medium business focus",
      "Ontario & Alberta coverage",
    ],
    accent: "hsl(194, 100%, 22%)",
  },
  {
    id: "02",
    title: "Tax Returns",
    subservices: [
      {
        label: "Personal Tax Returns (T1)",
        desc: "For individuals, self-employed persons, commissioned salespersons, sole proprietors, or business partnerships.",
      },
      {
        label: "Corporate Tax Returns (T2)",
        desc: "For small and medium-sized businesses, family businesses, professionals, and other corporations.",
      },
    ],
    accent: "hsl(345, 65%, 25%)",
  },
  {
    id: "03",
    title: "WSIB",
    description: "Comprehensive WSIB services to keep your business compliant.",
    features: [
      "WSIB registration for employers",
      "WSIB registration for self-employed",
      "Quarterly premium calculations",
    ],
    accent: "hsl(194, 100%, 18%)",
  },
  {
    id: "04",
    title: "GST & Payroll",
    description:
      "End-to-end GST and payroll management so you can focus on running your business.",
    features: [
      "Calculation & preparation",
      "Form filing",
      "Payment processing",
    ],
    accent: "hsl(194, 100%, 13%)",
  },
  {
    id: "05",
    title: "Notice of Objection",
    description:
      "We help you file official notices of objection with the appropriate tax authorities.",
    features: [
      "GST objections",
      "Personal tax objections",
      "Business tax objections",
    ],
    accent: "hsl(345, 65%, 20%)",
  },
];

export default function Services() {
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
    <section id="services" ref={sectionRef} className="py-28 bg-white">
      <div className="container-wide">
        {/* Section header */}
        <div className="mb-20">
          <div className="reveal">
            <span className="section-label text-teal-700/60 mb-4 inline-flex items-center gap-3">
              <span className="deco-line" style={{ background: "hsl(194,100%,22%)" }} />
              What We Do
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="reveal text-teal-900" style={{ transitionDelay: "0.1s" }}>
              Services Built<br />
              for Your Business
            </h2>
            <p
              className="reveal md:max-w-sm text-teal-700/70 text-base leading-relaxed md:pb-2"
              style={{ transitionDelay: "0.2s" }}
            >
              From day-to-day bookkeeping to complex tax filings — we handle
              your numbers with precision and care.
            </p>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              delay={index * 0.1}
              featured={index === 1} // Tax Returns gets larger card
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: (typeof services)[0];
  delay: number;
  featured?: boolean;
}

function ServiceCard({ service, delay, featured }: ServiceCardProps) {
  return (
    <div
      className={`reveal group relative bg-white rounded-3xl p-8 card-hover cursor-default ${
        featured ? "md:col-span-2 xl:col-span-1" : ""
      }`}
      style={{
        border: "1px solid hsl(194,100%,90%)",
        boxShadow:
          "0 4px 6px -1px rgba(0,52,68,0.04), 0 20px 40px -12px rgba(0,52,68,0.08)",
        transitionDelay: `${delay}s`,
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${service.accent}08, transparent)`,
        }}
      />

      {/* Number accent */}
      <div
        className="absolute top-5 right-6 font-display font-bold text-7xl pointer-events-none select-none"
        style={{
          color: service.accent,
          opacity: 0.06,
          lineHeight: 1,
        }}
      >
        {service.id}
      </div>

      {/* Colored dot */}
      <div
        className="w-10 h-10 rounded-xl mb-6 flex items-center justify-center"
        style={{ background: service.accent + "15" }}
      >
        <div
          className="w-3 h-3 rounded-full"
          style={{ background: service.accent }}
        />
      </div>

      <h3 className="font-display font-bold text-teal-900 mb-3 text-xl">
        {service.title}
      </h3>

      {service.description && (
        <p className="text-teal-700/65 text-sm leading-relaxed mb-4">
          {service.description}
        </p>
      )}

      {service.subservices && (
        <div className="space-y-4 mb-2">
          {service.subservices.map((sub, i) => (
            <div key={i} className="pl-3 border-l-2" style={{ borderColor: service.accent + "40" }}>
              <p className="text-sm font-semibold text-teal-800 mb-1">
                {sub.label}
              </p>
              <p className="text-xs text-teal-700/60 leading-relaxed">
                {sub.desc}
              </p>
            </div>
          ))}
        </div>
      )}

      {service.features && (
        <ul className="space-y-2 mt-2">
          {service.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm text-teal-700/70">
              <svg
                className="w-4 h-4 flex-shrink-0"
                style={{ color: service.accent }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-8 right-8 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{ background: service.accent }}
      />
    </div>
  );
}
