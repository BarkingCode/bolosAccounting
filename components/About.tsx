"use client";

import { useEffect, useRef } from "react";
import { Clock, ShieldCheck, Handshake, BarChart3, TrendingUp } from "lucide-react";

const values = [
  {
    icon: Handshake,
    title: "Trust",
    desc: "Built on 17+ years of honest, consistent service to every client.",
  },
  {
    icon: BarChart3,
    title: "Accuracy",
    desc: "Precise, compliant reporting — every number, every time.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    desc: "Your financial clarity is the foundation of your business growth.",
  },
];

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
                <Clock
                  size={20}
                  strokeWidth={1.5}
                  style={{ color: "hsl(194,100%,60%)" }}
                />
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
                <ShieldCheck
                  size={20}
                  strokeWidth={1.5}
                  style={{ color: "hsl(348,52%,55%)" }}
                />
                <h3 className="text-white text-xl">Mission Statement</h3>
              </div>
              <p className="leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                Our policy is to take care of clients&apos; all accounting,
                bookkeeping, and other financial works such as financial
                reports, financial planning etc. We will never be satisfied
                until our clients are — because your success is our success.
              </p>
            </div>

            {/* Divider */}
            <div
              className="h-px"
              style={{ background: "rgba(255,255,255,0.08)" }}
            />

            {/* Values */}
            <div className="fade-in" style={{ transitionDelay: "0.4s" }}>
              <p
                className="text-xs font-medium tracking-[0.2em] uppercase mb-6"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                What We Stand For
              </p>
              <div className="grid sm:grid-cols-3 gap-6">
                {values.map(({ icon: Icon, title, desc }) => (
                  <div key={title}>
                    <div
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-3"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                    >
                      <Icon size={18} strokeWidth={1.5} style={{ color: "hsl(194,100%,60%)" }} />
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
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
