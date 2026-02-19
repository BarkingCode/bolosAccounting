"use client";

import { useEffect, useRef } from "react";

export default function About() {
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
    <section
      id="about"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: "hsl(194, 100%, 10%)" }}
    >
      <div className="container-site relative z-10">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24">
          {/* Left */}
          <div className="lg:col-span-2">
            <p
              className="fade-in text-sm font-medium tracking-[0.2em] uppercase mb-4"
              style={{ color: "hsl(194,100%,55%)", opacity: 0.5 }}
            >
              Our Story
            </p>
            <h2
              className="fade-in text-white"
              style={{ transitionDelay: "0.1s" }}
            >
              About Bolos
              <br />
              Accounting
            </h2>
          </div>

          {/* Right */}
          <div className="lg:col-span-3 space-y-12">
            {/* History */}
            <div className="fade-in" style={{ transitionDelay: "0.2s" }}>
              <div className="flex items-center gap-3 mb-4">
                <svg
                  className="w-5 h-5"
                  style={{ color: "hsl(194,100%,60%)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-white text-xl">History</h3>
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full ml-2"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Est. 2007
                </span>
              </div>
              <p className="leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                Bolos Accounting was established in 2007, and provides
                Bookkeeping services to small and medium size companies in
                Ontario, Saskatchewan and Alberta. Bolos Accounting has been
                growing steadily ever since, building a trusted reputation
                through consistent, personal service.
              </p>
            </div>

            {/* Divider */}
            <div
              className="h-px"
              style={{ background: "rgba(255,255,255,0.08)" }}
            />

            {/* Mission */}
            <div className="fade-in" style={{ transitionDelay: "0.3s" }}>
              <div className="flex items-center gap-3 mb-4">
                <svg
                  className="w-5 h-5"
                  style={{ color: "hsl(348,52%,55%)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <h3 className="text-white text-xl">Mission Statement</h3>
              </div>
              <p className="leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                Our policy is to take care of clients&apos; all accounting,
                bookkeeping, and other financial works such as financial
                reports, financial planning etc. We will never be satisfied
                until our clients are — because your success is our success.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(194,100%,22%) 0%, transparent 70%)",
            opacity: 0.1,
            transform: "translate(40%, -40%)",
          }}
        />
      </div>
    </section>
  );
}
