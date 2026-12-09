"use client";

import { motion } from "motion/react";
import { MousePointer2 } from "lucide-react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/constants/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function Hero() {
  return (
    <section data-location="hero" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-treatment.webp"
          alt="Laser dentistry treatment at Sure Smile"
          fill
          priority
          className="object-cover object-[75%_center] sm:object-[65%_center] lg:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-neutral/90 via-deep-neutral/60 to-deep-neutral/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-neutral/70 via-transparent to-deep-neutral/30" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center px-margin-mobile lg:px-margin-desktop pt-[100px] pb-24">
        <Container className="max-w-3xl mx-0">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="flex items-center gap-2 mb-6 lg:mb-7 w-fit"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            <span className="font-nav-link text-[13px] lg:text-[15px] font-medium text-primary uppercase tracking-[0.14em]">
              Khar West, Mumbai
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display-hero text-[40px] sm:text-[52px] md:text-[72px] lg:text-[92px] text-white leading-[1.05] lg:leading-[1.02] mb-3"
          >
            Trusted <em className="italic text-primary-fixed-dim">Dentist</em>
            <br />
            &amp; Orthodontist
            <br />
            in Khar West,
            <br />
            Mumbai
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="font-display-hero italic text-primary-fixed-dim text-xl sm:text-2xl lg:text-4xl mt-4 lg:mt-6 mb-2"
          >
            We enSURE&hellip; you SMILE, always!
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="font-body-lg text-base lg:text-xl text-white/75 max-w-[460px] lg:max-w-[540px] mt-3 lg:mt-4 mb-8 lg:mb-12"
          >
            Trusted dental care since 2004, in the heart of Khar West, Mumbai.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="flex flex-wrap gap-3 lg:gap-4 mb-8 lg:mb-12"
          >
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi%20Sure%20Smile!%20I%27d%20like%20to%20book%20an%20appointment.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary px-6 py-3.5 lg:px-9 lg:py-[18px] rounded-full text-sm lg:text-lg font-medium inline-flex items-center gap-2 shadow-lg shadow-primary/30 hover:bg-primary-container hover:scale-[1.03] transition-all"
            >
              Book a Consultation
            </a>
            <a
              href="#services"
              className="bg-white/10 backdrop-blur-sm text-white px-6 py-3.5 lg:px-9 lg:py-[18px] rounded-full text-sm lg:text-lg font-medium border-[1.5px] border-white/30 hover:bg-white/20 hover:border-white/50 hover:scale-[1.03] transition-all"
            >
              Our Services
            </a>
          </motion.div>

          {/* Stats row — fixed overflow with flex-wrap + smaller gaps/text on mobile */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="flex flex-wrap gap-x-5 gap-y-4 sm:gap-x-7 lg:gap-x-11"
          >
            {[
              { num: "23", suffix: "+", label: "Years experience" },
              { num: "10", suffix: "+", label: "Professionals" },
              { num: "24", suffix: "hr", label: "Crown Installations" },
            ].map((s, i, arr) => (
              <div key={s.label} className="flex items-center gap-5 sm:gap-7 lg:gap-11">
                <div>
                  <div className="font-display-hero text-2xl sm:text-3xl lg:text-5xl font-bold text-white tracking-[-0.5px] leading-none">
                    {s.num}
                    <span className="text-primary-fixed-dim">{s.suffix}</span>
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/60 mt-1 sm:mt-1.5 tracking-[0.02em] whitespace-nowrap">
                    {s.label}
                  </div>
                </div>
                {i !== arr.length - 1 && (
                  <div className="hidden sm:block w-px self-stretch bg-white/20" />
                )}
              </div>
            ))}
          </motion.div>
        </Container>
      </div>

      {/* Floating badges — desktop only, unchanged */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: -4 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1.0] }}
        whileHover={{ rotate: 0, scale: 1.04 }}
        className="hidden lg:block absolute top-[16%] right-[6%] z-10 bg-primary text-white rounded-2xl px-6 py-5 shadow-xl shadow-black/30"
        style={{ clipPath: "polygon(4% 0%, 96% 2%, 100% 96%, 6% 100%, 0% 8%)" }}
      >
        <div className="text-xs font-medium uppercase tracking-wider opacity-85 mb-1">
          Ensuring you smile since
        </div>
        <div className="font-display-hero text-4xl font-bold leading-none">
          17<span className="text-lg align-top">+</span>
        </div>
        <div className="font-display-hero italic text-base mt-1">Years</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        whileHover={{ y: -4 }}
        className="hidden lg:block absolute top-[45%] right-[4%] z-10 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-lg shadow-black/20"
      >
        <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
          Laser dentistry
        </div>
        <div className="font-display-hero text-xl font-bold text-deep-neutral tracking-[-0.3px]">
          Comfort-focused
        </div>
        <div className="text-sm text-on-surface-variant mt-0.5">
          No drills · Fast healing
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        whileHover={{ y: -4 }}
        className="hidden lg:block absolute bottom-[10%] right-[8%] z-10 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-lg shadow-black/20"
      >
        <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
          Today&apos;s clinic
        </div>
        <div className="font-display-hero text-xl font-bold text-deep-neutral tracking-[-0.3px]">
          Open Now
        </div>
        <div className="text-sm text-on-surface-variant mt-0.5">
          10:00 AM – 1:30 PM and 4:30 PM – 8:00 PM
        </div>
      </motion.div>

      {/* Scroll indicator — desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="hidden lg:flex absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-white/60"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: [0.4, 0.0, 0.2, 1.0] }}
          className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center"
        >
          <MousePointer2 size={15} />
        </motion.div>
        <span className="text-xs uppercase tracking-[0.14em]">
          Scroll to explore
        </span>
      </motion.div>
    </section>
  );
}