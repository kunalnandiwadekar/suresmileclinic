"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import { testimonials, reviewStats } from "@/data/testimonials";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: (i % 3) * 0.08 },
  }),
};

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-16 lg:py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop bg-surface-off-white"
    >

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 lg:mb-14 text-left"
        >
          <div className="flex items-center gap-2 mb-3 lg:mb-4">
            <span className="w-6 h-[2px] bg-primary" />
            <span className="font-nav-link text-[13px] font-bold text-primary uppercase tracking-[0.14em]">
              Patient Stories
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              id="testimonials-heading"
              className="font-display-hero text-[32px] sm:text-[42px] lg:text-[56px] leading-[1.15] lg:leading-[1.1] text-deep-neutral"
            >
              Loved by <em className="italic text-primary">our patients</em>
            </h2>
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>
              <span className="font-display-hero text-lg font-bold text-deep-neutral">
                {reviewStats.ratingValue.toFixed(1)}
              </span>
              <span className="text-on-surface-variant text-sm">
                ({reviewStats.reviewCount} Google reviews)
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name + i}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="bg-white rounded-2xl p-6 border border-border-mid flex flex-col"
            >
              <Quote size={22} className="text-primary/30 mb-3" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={13}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-4 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <span className="font-display-hero text-base text-deep-neutral">
                {t.name}
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
