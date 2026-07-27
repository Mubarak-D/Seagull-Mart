"use client";

import React, { useState } from "react";

const faqs = [
  {
    question: "Do you offer delivery across Sri Lanka?",
    answer: "Yes, we offer regional delivery within the Galle district via local couriers and nationwide shipping for bulk orders via reputable national courier services. Contact us on WhatsApp for current delivery rates and timelines.",
  },
  {
    question: "What payment methods do you accept in-store?",
    answer: "We accept all major credit and debit cards (Visa, Mastercard, Amex) at our retail shop in Galle. We also support bank transfers for delivery orders and pre-orders.",
  },
  {
    question: "Are your products genuine international imports?",
    answer: "100% Guaranteed. We only stock authentic international brands (Lindt, Ferrero, Davidoff, etc.) imported directly from the UK, Europe, and other global markets. We never sell generic replicas.",
  },
  {
    question: "Do you offer special rates for bulk or event orders?",
    answer: "Absolutely! We specialize in wholesale-competitive pricing for bulk packets. Whether it's for a wedding, party, or gift hampers, we provide significant discounts on volume purchases. Message us for a custom quote.",
  },
  {
    question: "Can I pre-order for quick pickup?",
    answer: "Yes! To save time while traveling, you can send us your order via WhatsApp. We will pack it and have it ready for you to collect as soon as you arrive at our shop on Colombo Main Rd.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-subtle-pattern">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent mb-2">
            Common Questions
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-16 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-primary/10 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-primary/5 transition-colors duration-200"
              >
                <span className="font-poppins font-bold text-sm sm:text-base text-text-primary">
                  {faq.question}
                </span>
                <span className={`flex-shrink-0 ml-4 transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`}>
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                } overflow-hidden`}
              >
                <div className="p-6 pt-0 text-sm sm:text-base text-text-secondary leading-relaxed border-t border-primary/5">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-primary/5 rounded-3xl border border-primary/10 text-center">
          <p className="text-sm text-text-secondary">
            Still have questions? We're here to help!
          </p>
          <a
            href="https://wa.me/94764095180?text=Hi%20Seagull%20Mart,%20I%20have%20 a%20question%20not%20covered%20in%20your%20FAQ..."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 font-bold text-primary hover:text-primary-dark transition-colors duration-200"
          >
            Chat with us on WhatsApp
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
