"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import { faqs } from "@/data/faqs";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 lg:py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop bg-surface-off-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Container className="max-w-3xl">
        <div className="mb-8 lg:mb-12">
          <div className="flex items-center gap-2 mb-3 lg:mb-4">
            <span className="w-6 h-[2px] bg-primary" />
            <span className="font-nav-link text-[13px] lg:text-[28px] font-bold text-primary uppercase tracking-[0.14em]">
              FAQ
            </span>
          </div>
          <h2
            id="faq-heading"
            className="font-display-hero text-[32px] sm:text-[42px] lg:text-[56px] leading-[1.15] lg:leading-[1.1] text-deep-neutral"
          >
            Common <em className="italic text-primary">Questions</em>
          </h2>
        </div>

        <div className="divide-y divide-border-mid border-y border-border-mid">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 lg:py-6 text-left"
              >
                <span className="font-display-hero text-lg lg:text-xl text-deep-neutral">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 text-primary"
                >
                  <ChevronDown size={20} />
                </motion.span>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === i ? "auto" : 0,
                  opacity: openIndex === i ? 1 : 0,
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <p className="pb-5 lg:pb-6 text-sm lg:text-base text-on-surface-variant leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
