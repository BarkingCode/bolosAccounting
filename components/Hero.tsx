"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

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

    const reveals = heroRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, hsl(194,100%,15%) 0%, hsl(194,100%,10%) 50%, hsl(345,65%,12%) 100%)",
      }}
    >
      {/* Decorative background elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Large circle - top right */}
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full pulse-glow"
          style={{
            background:
              "radial-gradient(circle, hsl(194,100%,22%) 0%, transparent 70%)",
            opacity: 0.25,
          }}
        />
        {/* Medium circle - bottom left */}
        <div
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full pulse-glow"
          style={{
            background:
              "radial-gradient(circle, hsl(345,65%,25%) 0%, transparent 70%)",
            opacity: 0.15,
            animationDelay: "2s",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(hsl(194,100%,70%) 1px, transparent 1px), linear-gradient(90deg, hsl(194,100%,70%) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            opacity: 0.04,
          }}
        />
      </div>

      {/* Floating decorative numbers */}
      <div
        className="absolute top-24 right-16 float-anim hidden lg:block"
        aria-hidden="true"
        style={{ animationDelay: "0s" }}
      >
        <span
          className="text-9xl font-display font-bold text-white"
          style={{ opacity: 0.04, lineHeight: 1 }}
        >
          2007
        </span>
      </div>

      <div className="container-wide relative z-10 pt-28 pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Left column — text */}
          <div className="lg:col-span-7 xl:col-span-6">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="section-label text-teal-100/60 mb-6 inline-flex items-center gap-3">
                <span className="deco-line bg-teal-400/60" />
                Est. 2007 · Toronto, Ontario
              </span>
            </div>

            <h1
              className="reveal text-white leading-[1.05] mb-6"
              style={{ transitionDelay: "0.2s" }}
            >
              Accounting is{" "}
              <br />
              not just{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, hsl(194,100%,75%) 0%, hsl(194,100%,55%) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                numbers.
              </span>
            </h1>

            <div
              className="reveal mb-4"
              style={{ transitionDelay: "0.3s" }}
            >
              <p
                className="text-3xl md:text-4xl font-display font-semibold text-white/90 italic"
                style={{ letterSpacing: "-0.01em" }}
              >
                We do it Right.
              </p>
            </div>

            <p
              className="reveal text-white/60 text-lg max-w-xl mb-10 leading-relaxed"
              style={{ transitionDelay: "0.4s" }}
            >
              Trusted bookkeeping and tax expertise for small and medium-sized
              businesses across Ontario and Alberta. We've been growing
              alongside our clients since 2007.
            </p>

            <div
              className="reveal flex flex-wrap gap-4"
              style={{ transitionDelay: "0.5s" }}
            >
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary"
              >
                Our Services
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-outline"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right column — stats */}
          <div className="lg:col-span-5 xl:col-span-6 xl:pl-12">
            <div
              className="reveal grid grid-cols-2 gap-4"
              style={{ transitionDelay: "0.45s" }}
            >
              {[
                {
                  number: "17+",
                  label: "Years of Experience",
                  color: "hsl(194,100%,22%)",
                },
                {
                  number: "100%",
                  label: "Client Satisfaction",
                  color: "hsl(345,65%,25%)",
                },
                {
                  number: "ON & AB",
                  label: "Provinces Served",
                  color: "hsl(194,100%,18%)",
                },
                {
                  number: "T1 & T2",
                  label: "Tax Expertise",
                  color: "hsl(194,100%,14%)",
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="relative p-6 rounded-2xl overflow-hidden group cursor-default"
                  style={{
                    background:
                      "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${stat.color}30, transparent)`,
                    }}
                  />
                  <div className="relative">
                    <div className="font-display text-3xl font-bold text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-xs font-medium text-white/50 tracking-wide uppercase">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Services quick list */}
            <div
              className="reveal mt-6 p-6 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                transitionDelay: "0.55s",
              }}
            >
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-4">
                Our Services
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Bookkeeping",
                  "Tax Returns (T1 & T2)",
                  "WSIB Registration",
                  "GST & Payroll",
                  "Notice of Objection",
                  "Financial Planning",
                ].map((service, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-white/70"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "hsl(194,100%,55%)" }}
                    />
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <span className="text-xs tracking-widest uppercase font-medium">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
