"use client";

import { useEffect, useRef } from "react";

const contactItems = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Address",
    value: "13U – 951 Wilson Ave\nToronto, ON M3K 2A7",
    href: "https://www.google.ca/maps/place/13U-951+Wilson+Ave,+North+York,+ON+M3K+2A7/@43.7281238,-79.4778505,17z",
    color: "hsl(194, 100%, 22%)",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "(416) 654-0794",
    href: "tel:4166540794",
    color: "hsl(345, 65%, 25%)",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
      </svg>
    ),
    label: "Fax",
    value: "(416) 654-4783",
    href: undefined,
    color: "hsl(194, 100%, 18%)",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "info@bolosaccounting.com",
    href: "mailto:info@bolosaccounting.com",
    color: "hsl(345, 65%, 25%)",
  },
];

export default function Contact() {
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
    <section id="contact" ref={sectionRef} className="py-28 bg-white">
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left: heading + copy */}
          <div className="lg:col-span-5">
            <div className="reveal">
              <span className="section-label text-teal-700/60 mb-4 inline-flex items-center gap-3">
                <span className="deco-line" style={{ background: "hsl(194,100%,22%)" }} />
                Get In Touch
              </span>
            </div>
            <h2
              className="reveal text-teal-900 mt-4 mb-6"
              style={{ transitionDelay: "0.1s" }}
            >
              Let&apos;s Start a
              <br />
              Conversation
            </h2>
            <p
              className="reveal text-teal-700/65 leading-relaxed mb-10"
              style={{ transitionDelay: "0.2s" }}
            >
              Our dedication and experience would benefit you, your business,
              or someone you know. We&apos;d love to hear from you — reach out
              today and let&apos;s talk about how we can help.
            </p>

            {/* Map placeholder / CTA */}
            <div
              className="reveal rounded-2xl overflow-hidden"
              style={{
                transitionDelay: "0.3s",
                background: "linear-gradient(135deg, hsl(194,100%,10%), hsl(194,100%,15%))",
                border: "1px solid hsl(194,100%,25%)",
              }}
            >
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "hsl(194,100%,22%)" }}
                  >
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-white/40">Location</p>
                    <p className="text-sm font-medium text-white">Toronto, Ontario</p>
                  </div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  13U – 951 Wilson Ave<br />
                  Toronto, ON M3K 2A7
                </p>
                <a
                  href="https://www.google.ca/maps/place/13U-951+Wilson+Ave,+North+York,+ON+M3K+2A7/@43.7281238,-79.4778505,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300 hover:text-teal-100 transition-colors"
                >
                  View on Google Maps
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right: contact cards */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactItems.map((item, index) => {
                const Wrapper = item.href ? "a" : "div";
                const wrapperProps = item.href
                  ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
                  : {};

                return (
                  <Wrapper
                    key={index}
                    {...(wrapperProps as Record<string, string>)}
                    className={`reveal group relative p-6 rounded-2xl ${item.href ? "cursor-pointer" : ""} transition-all duration-300 hover:-translate-y-1`}
                    style={{
                      background: "white",
                      border: "1px solid hsl(194,100%,88%)",
                      boxShadow: "0 4px 6px -1px rgba(0,52,68,0.04), 0 10px 30px -8px rgba(0,52,68,0.06)",
                      transitionDelay: `${index * 0.1}s`,
                    }}
                  >
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: item.color + "06" }}
                    />

                    <div className="relative">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                        style={{ background: item.color + "15", color: item.color }}
                      >
                        {item.icon}
                      </div>

                      <p className="text-xs font-semibold tracking-[0.15em] uppercase text-teal-500 mb-2">
                        {item.label}
                      </p>
                      <p className="font-semibold text-teal-900 text-base leading-snug whitespace-pre-line">
                        {item.value}
                      </p>

                      {item.href && (
                        <div className="mt-4 flex items-center gap-1.5 text-xs font-medium transition-colors" style={{ color: item.color }}>
                          {item.label === "Address" ? "Get directions" :
                           item.label === "Email" ? "Send email" : "Call now"}
                          <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            {/* Hours note */}
            <div
              className="reveal mt-4 p-5 rounded-2xl flex items-center gap-4"
              style={{
                background: "hsl(194,100%,96%)",
                border: "1px solid hsl(194,100%,88%)",
                transitionDelay: "0.45s",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background: "hsl(194,100%,22%)", color: "white" }}
              >
                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-teal-800 mb-0.5">Business Hours</p>
                <p className="text-xs text-teal-600/70">Monday – Friday · 9:00 AM – 5:00 PM EST</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
