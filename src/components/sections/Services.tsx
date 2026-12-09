"use client";

import {
  Heart,
  Plus,
  Circle,
  Sparkle,
  ShieldQuestion,
  Home,
  Zap,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Moon,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Container from "@/components/ui/Container";

const services = [
  {
    href: "/services/cosmetic",
    icon: Heart,
    name: "Cosmetic Smile Design",
    desc: "Veneers, whitening, and complete smile makeovers tailored for you.",
    image: "/images/services/pexels-karola-g-6627344.webp",
  },
  {
    href: "/services/implants",
    icon: Plus,
    name: "Dental Implants",
    desc: "Permanent, natural-looking implant solutions for missing teeth.",
    image: "/images/services/implants.webp",
  },
  {
    href: "/services/aligners",
    icon: Circle,
    name: "Braces & Aligners",
    desc: "Metal, ceramic & invisible aligners — NRI and working-professional-friendly.",
    image: "/images/services/pexels-kaplanart-13207280.webp",
  },
  {
    href: "/services/crowns",
    icon: Sparkle,
    name: "24-Hour Crowns",
    desc: "CAD/CAM digital impressions — your crown ready in one day.",
    image: "/images/services/24hourcrown.webp",
  },
  {
    href: "/services/tmj",
    icon: ShieldQuestion,
    name: "TMJ Disorder",
    desc: "Diagnosis and personalised treatment plans for jaw pain relief.",
    image: "/images/services/images.webp",
  },
  {
    href: "/services/gum-care",
    icon: Home,
    name: "GumCare",
    desc: "Advanced solutions to ensure healthy, strong gums for life.",
    image: "/images/services/gumcare.webp",
  },
  {
    href: "/services/root-canal",
    icon: Zap,
    name: "Root Canals",
    desc: "Root canal treatment using modern techniques and local anaesthetic.",
    image: "/images/services/pexels-anastasia-shuraeva-8935232.webp",
  },
  {
    href: "/services/general",
    icon: Sparkles,
    name: "Comfort-focused Treatment",
    desc: "Advanced techniques and laser technology ensuring maximum comfort.",
    image: "/images/services/pexels-babydov-7789678.webp",
  },
  {
    href: "/services/general-dentistry",
    icon: CheckCircle,
    name: "General Dentistry",
    desc: "Routine cleanings, fillings, and preventive care for the whole family.",
    image: "/images/services/generaldentistry.webp",
  },
  {
    href: "/services/osa",
    icon: Moon,
    name: "Obstructive Sleep Apnea (OSA)",
    desc: "Screening and custom oral appliance therapy for better sleep.",
    image: "/images/services/osa.webp",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-surface-off-white py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop overflow-hidden"
    >
      {/* Diagonal color band */}
      <div
        className="absolute inset-0 bg-pink-tint/50 pointer-events-none"
        style={{
          clipPath: "polygon(0% 0%, 45% 0%, 25% 100%, 0% 100%)",
        }}
      />
      <div
        className="absolute inset-0 bg-pink-tint/25 pointer-events-none"
        style={{
          clipPath: "polygon(45% 0%, 62% 0%, 42% 100%, 25% 100%)",
        }}
      />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14 text-left"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-[2px] bg-primary" />
            <span className="font-nav-link text-[28px] font-bold text-primary uppercase tracking-[0.14em]">
              Our Service
            </span>
          </div>
          <h2
            id="services-heading"
            className="font-display-hero text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.1] text-deep-neutral max-w-3xl"
          >
            Everything your{" "}
            <em className="italic text-primary">Smile needs, under one roof</em>
          </h2>
          <p className="mt-4 text-base lg:text-lg text-on-surface-variant max-w-2xl">
            From routine checkups to advanced dental services in Khar West, Mumbai, we provide comprehensive care for every member of your family.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ href, icon: Icon, name, desc, image }) => (
            <motion.div
              key={href}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative bg-white rounded-2xl overflow-hidden border border-border-mid hover:border-primary hover:shadow-xl hover:shadow-primary/10 transition-colors duration-300 flex flex-col"
            >
              {/* Photo */}
              <div className="relative h-52 w-full overflow-hidden bg-pink-tint/40">
                <Image
                  src={image}
                  alt={`${name} service at Sure Smile Dental Clinic, Khar West`}
                  fill
                  className="object-cover grayscale-[15%] contrast-[1.02] saturate-[0.9] group-hover:grayscale-0 group-hover:saturate-100 group-hover:scale-105 transition-all duration-500 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent" />

                {/* Icon chip overlapping the photo's bottom-left corner */}
                <div className="absolute left-6 w-12 h-12 rounded-xl bg-white shadow-lg shadow-black/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300" style={{ bottom: 'calc(var(--spacing) * 35)' }}>
                  <Icon
                    className="text-primary group-hover:text-white transition-colors duration-300"
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>
              </div>

              {/* Text */}
              <div className="p-8 pt-10 flex flex-col flex-1">
                <h3 className="font-display-hero text-2xl font-bold text-deep-neutral mb-2">
                  {name}
                </h3>
                <p className="font-body-lg text-base leading-relaxed text-on-surface-variant flex-1 mb-4">
                  {desc}
                </p>
                <a
                  href={href}
                  className="inline-flex items-center gap-2 text-primary font-nav-link text-sm font-semibold uppercase tracking-[0.1em] hover:gap-3 transition-all duration-300"
                >
                  Explore {name}
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}