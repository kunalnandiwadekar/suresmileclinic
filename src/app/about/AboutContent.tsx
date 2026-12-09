"use client";

import { motion } from "motion/react";
import { MapPin, Phone, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";

const specialities = [
  "Dental Implant Surgery",
  "Dental Braces & Clear Aligners",
  "Dental Ceramics & Porcelain Veneers",
  "In-Office Teeth Whitening",
  "Scaling & Polishing",
  "Root Canal Treatment",
  "Corporate Dental Camps",
  "Immediate Loading Implants",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export default function AboutContent() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-16"
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="w-6 h-[2px] bg-primary" />
          <span className="font-nav-link text-[28px] font-bold text-primary uppercase tracking-[0.14em]">
            About
          </span>
        </div>
        <h1 className="font-display-hero text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.1] text-deep-neutral mb-8">
          Our <em className="italic text-primary">Story</em>
        </h1>
        <p className="font-body-lg text-lg lg:text-xl text-on-surface-variant leading-relaxed mb-8">
          {SITE_CONFIG.name} has been a trusted name in Khar West, Mumbai for over two decades, led by Dr. Maitreyee Dhanjani and Dr. Vishal Dhanjani. The clinic combines general and cosmetic dentistry with specialist orthodontic care under one roof — from routine cleanings and root canals to complex full-smile reconstructions and braces. Patients describe an unhurried, detail-first approach: treatment plans are explained clearly before any procedure begins, and both doctors are known for staying accessible between visits for follow-up questions or concerns.
        </p>
        <blockquote className="border-l-4 border-primary pl-6 py-4 my-12 bg-surface-off-white rounded-r-lg">
          <p className="font-display-hero text-2xl lg:text-3xl text-deep-neutral italic">
            "Complex cases, explained simply — and treated with patience."
          </p>
        </blockquote>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        className="mb-16"
      >
        <h2 className="font-display-hero text-3xl lg:text-4xl text-deep-neutral mb-8">
          Our <em className="italic text-primary">Specialities</em>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {specialities.map((speciality, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              custom={i * 0.05}
              className="flex items-center gap-3 p-4 bg-surface-off-white rounded-lg border border-border-mid"
            >
              <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
              <span className="font-body-lg text-base text-on-background">{speciality}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
      >
        <h2 className="font-display-hero text-3xl lg:text-4xl text-deep-neutral mb-8">
          Visit <em className="italic text-primary">Us</em>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-nav-link text-sm font-bold text-primary mb-2 uppercase tracking-[0.1em]">Address</p>
                <p className="font-body-lg text-base text-on-background">
                  {SITE_CONFIG.address}<br />
                  <span className="text-on-surface-variant text-sm">(Landmark: {SITE_CONFIG.landmark})</span>
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Clock size={20} className="text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-nav-link text-sm font-bold text-primary mb-2 uppercase tracking-[0.1em]">Hours</p>
                <p className="font-body-lg text-base text-on-background">
                  Monday – Saturday<br />
                  10:00 AM – 1:30 PM and 4:30 PM – 8:00 PM
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Phone size={20} className="text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-nav-link text-sm font-bold text-primary mb-2 uppercase tracking-[0.1em]">Contact</p>
                <p className="font-body-lg text-base text-on-background">
                  {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-surface-off-white rounded-2xl overflow-hidden border border-border-mid">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.8396327348!2d72.8313906!3d19.0707542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8f5e8e8e8e9%3A0x1234567890abcdef!2sSai%20Sangeet%20Building%2C%20Linking%20Road%2C%20Khar%20West%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sure Smile Dental Clinic Location"
            />
          </div>
        </div>
      </motion.div>
    </>
  );
}
