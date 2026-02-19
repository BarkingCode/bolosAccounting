"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import SplitText from "./SplitText";

export default function Hero() {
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
      id="home"
      ref={ref}
      className="relative min-h-[90vh] flex items-end pb-20 md:pb-28 pt-32 overflow-hidden"
      style={{ background: "linear-gradient(175deg, #f0fafb 0%, #ffffff 40%, #f9f7f4 100%)" }}
    >
      {/* Subtle decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Large teal circle */}
        <div
          className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(194,100%,89%) 0%, transparent 70%)",
            opacity: 0.5,
          }}
        />
        {/* Small burgundy accent */}
        <div
          className="absolute bottom-20 left-10 w-72 h-72 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(348,52%,85%) 0%, transparent 70%)",
            opacity: 0.3,
          }}
        />
        {/* Thin horizontal line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-200/40 to-transparent" />
      </div>

      <div className="container-site relative z-10">
        <div className="max-w-3xl">
          <p
            className="fade-in text-sm font-medium tracking-[0.2em] uppercase text-teal-600/60 mb-6"
            style={{ transitionDelay: "0.1s" }}
          >
            Established 2007 · Toronto, Ontario
          </p>

          {/* Animated heading via SplitText */}
          <h1 className="mb-6">
            <SplitText
              text="Accounting is not"
              wordDelay={65}
              startDelay={200}
            />
            <br />
            {"just "}
            <SplitText
              text="numbers."
              wordDelay={65}
              startDelay={480}
              className="italic text-burgundy"
            />
          </h1>

          <p
            className="fade-in text-2xl md:text-3xl font-display font-medium text-teal-900/80 mb-8"
            style={{ transitionDelay: "0.3s", letterSpacing: "-0.01em" }}
          >
            We do it Right.
          </p>

          <p
            className="fade-in text-lg text-teal-800/50 max-w-xl mb-12 leading-relaxed"
            style={{ transitionDelay: "0.4s" }}
          >
            Trusted bookkeeping and tax expertise for small and medium-sized
            businesses across Ontario and Alberta. Growing alongside our
            clients since 2007.
          </p>

          <div
            className="fade-in flex flex-wrap gap-4"
            style={{ transitionDelay: "0.5s" }}
          >
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-teal-900 text-white text-sm font-medium tracking-wide rounded-full hover:bg-teal-950 transition-all duration-300"
            >
              Our Services
              <ArrowDown size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-teal-900/20 text-teal-900 text-sm font-medium tracking-wide rounded-full hover:border-teal-900/40 transition-all duration-300"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Side stats — desktop only */}
        <div className="hidden lg:flex absolute right-12 bottom-28 flex-col gap-10 text-right">
          {[
            { num: "17+", label: "Years" },
            { num: "ON & AB", label: "Provinces" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl font-semibold text-teal-900/15">
                {stat.num}
              </div>
              <div className="text-xs font-medium tracking-[0.15em] uppercase text-teal-700/30 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
