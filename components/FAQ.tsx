"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What bookkeeping services does Bolos Accounting offer?",
    answer:
      "Bolos Accounting offers comprehensive bookkeeping services for small and medium-sized businesses, including regular on-site visits for Toronto-based clients and remote bookkeeping for out-of-town clients who can send documents by mail. Our bookkeeping services cover financial record management, financial reports, and financial planning across Ontario and Alberta.",
  },
  {
    question: "What areas does Bolos Accounting serve?",
    answer:
      "Bolos Accounting serves businesses primarily in Ontario and Alberta, Canada. Our Toronto office handles clients across the Greater Toronto Area with regular on-site visits. We also provide remote bookkeeping services to clients across Ontario, Saskatchewan, and Alberta. For out-of-town clients, documents can be submitted by mail.",
  },
  {
    question: "What types of tax returns does Bolos Accounting handle?",
    answer:
      "Bolos Accounting handles Personal Tax Returns (T1) for individuals, self-employed persons, commissioned salespersons, sole proprietors, and business partnerships. We also prepare Corporate Tax Returns (T2) for small and medium-sized businesses, family businesses, professionals, and other corporations. Additionally, we assist with GST filings, WSIB registration and reporting, payroll, and notices of objection.",
  },
  {
    question: "How long has Bolos Accounting been in business?",
    answer:
      "Bolos Accounting was established in 2007 and has been serving Canadian small and medium-sized businesses for over 17 years. Throughout that time, we have built a trusted reputation through consistent, personal service — growing steadily alongside our clients.",
  },
  {
    question: "How can I contact Bolos Accounting?",
    answer:
      "You can reach Bolos Accounting at our Toronto office located at 13U – 951 Wilson Ave, Toronto, ON M3K 2A7. Call us at (416) 654-0794, fax us at (416) 654-4783, or email info@bolosaccounting.com. We are available Monday through Friday.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section id="faq" ref={ref} className="section-padding bg-cream">
        <div className="container-site">
          <div className="mb-16">
            <p className="fade-in text-sm font-medium tracking-[0.2em] uppercase text-teal-600 mb-4">
              Common Questions
            </p>
            <h2 className="fade-in" style={{ transitionDelay: "0.1s" }}>
              FAQ
            </h2>
            <p
              className="fade-in text-teal-800/80 mt-4 max-w-lg"
              style={{ transitionDelay: "0.15s" }}
            >
              Answers to the questions we hear most often from businesses
              across Ontario and Alberta.
            </p>
          </div>

          <div className="max-w-2xl">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className="fade-in border-b border-teal-100/80"
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                  >
                    <span className="text-base font-medium text-teal-900 group-hover:text-teal-700 transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      className={`flex-shrink-0 text-teal-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-answer-${i}`}
                    role="region"
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 pb-5" : "max-h-0"
                    }`}
                  >
                    <p className="text-teal-800/80 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
