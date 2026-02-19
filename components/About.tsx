"use client";

import { useEffect, useRef } from "react";

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-32"
      style={{
        background:
          "linear-gradient(160deg, hsl(194,100%,10%) 0%, hsl(194,100%,13%) 60%, hsl(345,65%,12%) 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(194,100%,22%) 0%, transparent 70%)",
            opacity: 0.15,
            transform: "translate(30%, -30%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(345,65%,25%) 0%, transparent 70%)",
            opacity: 0.12,
            transform: "translate(-30%, 30%)",
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(hsl(194,100%,70%) 1px, transparent 1px), linear-gradient(90deg, hsl(194,100%,70%) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            opacity: 0.03,
          }}
        />
      </div>

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: heading */}
          <div className="lg:col-span-4">
            <div className="reveal">
              <span className="section-label text-teal-100/40 mb-6 inline-flex items-center gap-3">
                <span className="deco-line" style={{ background: "hsl(194,100%,55%)" }} />
                Our Story
              </span>
            </div>
            <h2
              className="reveal text-white mt-4 lg:sticky lg:top-28"
              style={{ transitionDelay: "0.1s" }}
            >
              About
              <br />
              Bolos
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, hsl(194,100%,75%) 0%, hsl(194,100%,55%) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Accounting
              </span>
            </h2>
          </div>

          {/* Right: content */}
          <div className="lg:col-span-8 grid gap-8">
            {/* Timeline: History */}
            <div
              className="reveal relative p-8 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
                transitionDelay: "0.2s",
              }}
            >
              <div className="flex items-start gap-6">
                <div
                  className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                  style={{ background: "hsl(194,100%,22%)" }}
                >
                  {/* Clock icon */}
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <h3 className="text-white font-display font-bold">
                      History
                    </h3>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
                      style={{
                        background: "hsl(194,100%,22%)",
                        color: "hsl(194,100%,80%)",
                      }}
                    >
                      Est. 2007
                    </span>
                  </div>
                  <p className="text-white/60 leading-relaxed">
                    Bolos Accounting was established in 2007, and provides
                    Bookkeeping services to small and medium size companies in
                    Ontario, Saskatchewan and Alberta. Bolos Accounting has been
                    growing steadily ever since, building a trusted reputation
                    through consistent, personal service.
                  </p>
                </div>
              </div>

              {/* Decorative year */}
              <div
                className="absolute bottom-4 right-6 font-display font-bold text-6xl pointer-events-none"
                style={{ color: "hsl(194,100%,55%)", opacity: 0.06, lineHeight: 1 }}
              >
                2007
              </div>
            </div>

            {/* Mission Statement */}
            <div
              className="reveal relative p-8 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
                transitionDelay: "0.3s",
              }}
            >
              <div className="flex items-start gap-6">
                <div
                  className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                  style={{ background: "hsl(345,65%,25%)" }}
                >
                  {/* Target icon */}
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-display font-bold mb-3">
                    Mission Statement
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    Our policy is to take care of clients&apos; all accounting,
                    bookkeeping, and other financial works such as financial
                    reports, financial planning etc. We will never be satisfied
                    until our clients are — because your success is our success.
                  </p>
                </div>
              </div>
            </div>

            {/* Values row */}
            <div
              className="reveal grid sm:grid-cols-3 gap-4"
              style={{ transitionDelay: "0.4s" }}
            >
              {[
                {
                  label: "Trust",
                  desc: "Built on honest, transparent relationships with every client.",
                  icon: "🤝",
                },
                {
                  label: "Precision",
                  desc: "Every number matters. We treat your finances with the care they deserve.",
                  icon: "📊",
                },
                {
                  label: "Growth",
                  desc: "We grow alongside our clients, adapting to their evolving needs.",
                  icon: "📈",
                },
              ].map((value) => (
                <div
                  key={value.label}
                  className="p-5 rounded-xl text-center"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="text-2xl mb-3">{value.icon}</div>
                  <h4 className="text-white font-semibold text-sm mb-2">
                    {value.label}
                  </h4>
                  <p className="text-white/45 text-xs leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
