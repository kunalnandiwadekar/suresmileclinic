"use client";

import {
  Zap,
  Monitor,
  ArrowDownToLine,
  CalendarClock,
  Heart,
  CalendarCheck,
  Gauge,
  Scan,
} from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const items = [
  {
    icon: Zap,
    title: "Laser Dentistry",
    desc: "A modern dental treatment method that uses focused light beams (lasers) to treat both soft tissues (like gums) and hard tissues",
  },
  {
    icon: Monitor,
    title: "CAD/CAM Digital Impressions",
    desc: "No messy molds. Digital scans create precise crowns, veneers, and aligners — ready in 24 hours.",
  },
  {
    icon: ArrowDownToLine,
    title: "Digital X-Rays",
    desc: "90% less radiation than traditional X-rays. Instant results, higher diagnostic accuracy, safer for patients.",
  },
  {
    icon: CalendarClock,
    title: "Invisible Aligner Planning",
    desc: "CAD/CAM-based 3D aligner planning. See your smile result before treatment even begins.",
  },
  {
    icon: Heart,
    title: "Comfort-focused Dentistry",
    desc: "Advanced techniques and laser technology ensuring maximum comfort for all procedures.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment-Only Care",
    desc: "No waiting time at the clinic as we work only on appointments to ensure personalised care.",
  },
  {
    icon: Gauge,
    title: "Rapid Lab Turnaround",
    desc: "Quick turnaround of lab work which means shorter intervals between appointments.",
  },
  {
    icon: Scan,
    title: "Intraoral Digital Scanners",
    desc: "Use of intraoral digital scanners which reduce patient discomfort and provide accurate information for treatment planning.",
  },
];

const stats = [
  { num: "24", suffix: "hr", label: "Crowns" },
  { num: "0", suffix: "", label: "Drills Needed" },
  { num: "90", suffix: "%", label: "Less Radiation" },
  { num: "3", suffix: "D", label: "Aligner Planning" },
  { num: "23", suffix: "+", label: "Years Of Expert Care" },
  { num: "10", suffix: "+", label: "Professionals" },
];

export default function Technology() {
  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="bg-deep-neutral py-16 lg:py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop text-white"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 mb-12 lg:mb-16"
        >
          <div>
            <div className="flex items-center gap-2 mb-3 lg:mb-4">
              <span className="w-6 h-[2px] bg-primary-fixed-dim" />
              <span className="font-nav-link text-[13px] lg:text-[28px] font-bold text-primary-fixed-dim uppercase tracking-[0.14em]">
                Technology
              </span>
            </div>
            <h2
              id="technology-heading"
              className="font-display-hero text-[32px] sm:text-[42px] lg:text-[64px] leading-[1.15] lg:leading-[1.1] mb-4 lg:mb-6"
            >
              Cutting-edge care with{" "}
              <span className="italic text-primary-fixed-dim">human touch</span>
            </h2>
            <p className="font-body-lg text-base lg:text-lg text-outline-variant text-left">
              Advanced technology doesn&apos;t mean cold or clinical. It means your treatment is faster, more accurate, and far more comfortable than ever before.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="bg-white/5 rounded-2xl p-4 sm:p-6 lg:p-8 border border-white/10"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                  className="bg-white/5 rounded-xl px-3 py-4 sm:px-5 sm:py-6 border border-white/10 text-center"
                >
                  <div className="font-display-hero text-xl sm:text-3xl lg:text-4xl font-bold text-primary-fixed-dim mb-1">
                    {s.num}
                    {s.suffix}
                  </div>
                  <div className="text-[10px] sm:text-[13px] text-outline-variant uppercase tracking-[0.06em] sm:tracking-[0.08em]">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:gap-12">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ delay: i * 0.08 }}
              whileHover={{ x: 8 }}
              className="flex gap-4 sm:gap-6 items-start group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <Icon className="text-primary-fixed-dim" size={18} />
              </div>
              <div
                className={`w-full ${i !== items.length - 1 ? "border-b border-white/10 pb-6 lg:pb-8" : ""}`}
              >
                <h3 className="font-headline-sm text-xl sm:text-2xl lg:text-3xl mb-1.5 sm:mb-2">
                  {title}
                </h3>
                <p className="font-body-std text-sm sm:text-base lg:text-lg text-outline-variant">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}