"use client";

import { useEffect, useRef } from "react";
import { MapPin, Phone, Printer, Mail } from "lucide-react";

const contactItems = [
  {
    label: "Address",
    icon: MapPin,
    value: "13U – 951 Wilson Ave\nToronto, ON M3K 2A7",
    href: "https://www.google.ca/maps/place/13U-951+Wilson+Ave,+North+York,+ON+M3K+2A7/@43.7281238,-79.4778505,17z",
    action: "Get directions",
  },
  {
    label: "Phone",
    icon: Phone,
    value: "(416) 654-0794",
    href: "tel:4166540794",
    action: "Call now",
  },
  {
    label: "Fax",
    icon: Printer,
    value: "(416) 654-4783",
  },
  {
    label: "Email",
    icon: Mail,
    value: "info@bolosaccounting.com",
    href: "mailto:info@bolosaccounting.com",
    action: "Send email",
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={ref} className="section-padding bg-white">
      <div className="container-site">
        <div className="mb-16">
          <p className="fade-in text-sm font-medium tracking-[0.2em] uppercase text-teal-600 mb-4">
            Get in Touch
          </p>
          <h2 className="fade-in" style={{ transitionDelay: "0.1s" }}>
            Contact Us
          </h2>
          <p
            className="fade-in text-teal-800/80 mt-4 max-w-lg"
            style={{ transitionDelay: "0.15s" }}
          >
            Our dedication and experience would benefit you, your business,
            or someone you know. We&apos;d love to hear from you.
          </p>
        </div>

        <address className="not-italic">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactItems.map((item, i) => {
              const Tag = item.href ? "a" : "div";
              const Icon = item.icon;
              const linkProps = item.href
                ? { href: item.href, target: "_blank" as const, rel: "noopener noreferrer" }
                : {};

              return (
                <Tag
                  key={item.label}
                  {...linkProps}
                  className={`fade-in group p-6 rounded-xl border border-teal-100/60 bg-cream/50 hover:bg-cream transition-all duration-300 ${
                    item.href ? "cursor-pointer hover:-translate-y-1 hover:shadow-sm" : ""
                  }`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Icon
                      size={14}
                      strokeWidth={1.75}
                      className="text-teal-500/80 flex-shrink-0"
                    />
                    <p className="text-xs font-medium tracking-[0.15em] uppercase text-teal-500/80">
                      {item.label}
                    </p>
                  </div>
                  <p className="text-base font-medium text-teal-900 whitespace-pre-line leading-snug">
                    {item.value}
                  </p>
                  {item.action && (
                    <p className="text-sm text-burgundy/80 mt-3 group-hover:text-burgundy transition-colors">
                      {item.action} &rarr;
                    </p>
                  )}
                </Tag>
              );
            })}
          </div>
        </address>
      </div>
    </section>
  );
}
