// Doctors.tsx
"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { doctors } from "@/data/doctors";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

export default function Doctors() {
  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop bg-surface"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-24"
        >
          <span className="font-eyebrow text-eyebrow text-primary uppercase tracking-[0.3em] mb-4 text-[28px]">
            The experts
          </span>
          <h2
            id="doctors-heading"
            className="font-headline-lg text-headline-lg md:text-7xl text-on-background max-w-2xl"
          >
            Meet the hands behind your{" "}
            <span className="italic text-primary">Smile</span>
          </h2>
          <div className="w-24 h-[1px] bg-primary/20 mt-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.slug}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="lg:col-span-6 relative group"
            >
              <div className="relative bg-surface-off-white rounded-2xl overflow-hidden shadow-2xl shadow-primary/5 transition-shadow duration-300 hover:shadow-primary/15">
                <Link href={`/doctors/${doc.slug}`} className="block aspect-[4/5] overflow-hidden bg-pink-tint">
                  {doc.photo ? (
                    <Image
                      src={doc.photo}
                      alt={`${doc.name}, dentist at Sure Smile Dental Clinic`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-pink-tint" />
                  )}
                </Link>

                <div className="p-10 bg-white/90 backdrop-blur-md border-t border-pink-tint">
                  <Link href={`/doctors/${doc.slug}`}>
                    <h3 className="font-headline-md text-4xl text-on-background mb-2 hover:text-primary transition-colors">
                      {doc.name}
                    </h3>
                  </Link>
                  <p className="font-nav-link text-primary mb-4 text-lg">
                    {doc.qualification}
                  </p>

                  {doc.badge && (
                    <div className="inline-flex items-center gap-1.5 bg-pink-tint px-3.5 py-1.5 rounded-full font-label text-[13px] text-primary mb-4">
                      <span>★</span> {doc.badge}
                    </div>
                  )}

                  <p className="font-body-lg text-on-surface-variant text-base mb-5">
                    {doc.experience}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {doc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-surface-gray-light text-on-surface-variant text-sm px-3.5 py-1.5 rounded-full border border-border-mid"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`/doctors/${doc.slug}`}
                    className="inline-flex items-center gap-2 text-primary font-nav-link text-sm font-semibold uppercase tracking-[0.1em] hover:gap-3 transition-all duration-300"
                  >
                    View Profile
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}