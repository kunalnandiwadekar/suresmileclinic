"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { motion } from "motion/react";
import { doctors } from "@/data/doctors";
import { HAS_POSTS } from "@/data/blogPosts";
import { SITE_CONFIG } from "@/constants/site";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export default function DoctorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const doctor = doctors.find((d) => d.slug === slug);

  if (!doctor) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": doctor.name,
    "jobTitle": doctor.experience.split(" · ")[1] || doctor.experience,
    "worksFor": {
      "@type": "Dentist",
      "name": SITE_CONFIG.name,
      "url": "https://www.suresmileclinic.com"
    },
    "hasCredential": doctor.qualification.split(", ").map((cred) => ({
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": cred.split(" – ")[0],
      "educationalLevel": cred.includes(" – ") ? cred.split(" – ")[1] : cred
    })),
    "medicalSpecialty": doctor.tags,
    "description": doctor.bio,
    "url": `https://www.suresmileclinic.com/doctors/${doctor.slug}`
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.suresmileclinic.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Doctors",
        "item": "https://www.suresmileclinic.com/#doctors",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": doctor.name,
        "item": `https://www.suresmileclinic.com/doctors/${doctor.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar showBlog={HAS_POSTS} />
      <main className="min-h-screen bg-surface">
        <section className="py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop">
          <Container className="max-w-4xl">
            <a
              href="/#doctors"
              className="inline-flex items-center gap-2 text-primary font-nav-link text-sm font-semibold uppercase tracking-[0.1em] hover:gap-3 transition-all duration-300 mb-6"
            >
              <ArrowLeft size={16} />
              Back to Doctors
            </a>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-12"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="w-6 h-[2px] bg-primary" />
                <span className="font-nav-link text-[28px] font-bold text-primary uppercase tracking-[0.14em]">
                  Doctor
                </span>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                className="lg:col-span-1"
              >
                <div className="overflow-hidden bg-pink-tint rounded-2xl mb-6">
                  {doctor.photo ? (
                    <Image
                      src={doctor.photo}
                      alt={`${doctor.name}, dentist at Sure Smile Dental Clinic`}
                      width={400}
                      height={533}
                      className="w-full h-auto object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-pink-tint" />
                  )}
                </div>
                {doctor.badge && (
                  <div className="inline-flex items-center gap-1.5 bg-pink-tint px-4 py-2 rounded-full font-label text-sm text-primary">
                    <span>★</span> {doctor.badge}
                  </div>
                )}
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                custom={0.1}
                className="lg:col-span-2"
              >
                <h1 className="font-display-hero text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.1] text-deep-neutral mb-4">
                  {doctor.name}
                </h1>
                <p className="font-nav-link text-xl text-primary mb-6">
                  {doctor.qualification}
                </p>
                <p className="font-body-lg text-lg text-on-surface-variant mb-8">
                  {doctor.experience}
                </p>
                <div className="prose prose-lg max-w-none mb-8">
                  <p className="font-body-lg text-base lg:text-lg text-on-background leading-relaxed">
                    {doctor.bio}
                  </p>
                </div>
                {doctor.philosophy && (
                  <blockquote className="border-l-4 border-primary pl-6 py-4 my-8 bg-surface-off-white rounded-r-lg">
                    <p className="font-display-hero text-xl lg:text-2xl text-deep-neutral italic">
                      "{doctor.philosophy}"
                    </p>
                  </blockquote>
                )}
                <div className="flex flex-wrap gap-2">
                  {doctor.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-surface-gray-light text-on-surface-variant text-sm px-4 py-2 rounded-full border border-border-mid"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
