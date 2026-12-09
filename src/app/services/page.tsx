import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { ArrowRight } from "lucide-react";

const serviceImages: Record<string, string> = {
  "cosmetic": "/images/services/pexels-karola-g-6627344.webp",
  "implants": "/images/services/implants.webp",
  "aligners": "/images/services/pexels-kaplanart-13207280.webp",
  "crowns": "/images/services/24hourcrown.webp",
  "tmj": "/images/services/images.webp",
  "gum-care": "/images/services/gumcare.webp",
  "root-canal": "/images/services/pexels-anastasia-shuraeva-8935232.webp",
  "general": "/images/services/pexels-babydov-7789678.webp",
  "general-dentistry": "/images/services/generaldentistry.webp",
  "osa": "/images/services/osa.webp",
};

export const metadata: Metadata = {
  title: "Dental Services in Khar West, Mumbai | Sure Smile",
  description: "Comprehensive dental services at Sure Smile Dental Clinic in Khar West, Mumbai. From routine checkups to advanced treatments, we provide care for every member of your family.",
  alternates: {
    canonical: "https://www.suresmileclinic.com/services",
  },
};

export default function ServicesPage() {
  return (
    <main className="bg-surface-off-white py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop">
      <Container>
        <div className="text-left mb-14">
          <h1 className="font-display-hero text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.1] text-deep-neutral max-w-3xl mb-4">
            Our Services
          </h1>
          <p className="text-base lg:text-lg text-on-surface-variant max-w-2xl">
            From routine checkups to advanced dental services in Khar West, Mumbai, we provide comprehensive care for every member of your family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { slug: "cosmetic", name: "Cosmetic Smile Design" },
            { slug: "implants", name: "Dental Implants" },
            { slug: "aligners", name: "Braces & Aligners" },
            { slug: "crowns", name: "24-Hour Crowns" },
            { slug: "tmj", name: "TMJ Disorder" },
            { slug: "gum-care", name: "GumCare" },
            { slug: "root-canal", name: "Root Canals" },
            { slug: "general", name: "Comfort-focused Treatment" },
            { slug: "general-dentistry", name: "General Dentistry" },
            { slug: "osa", name: "Obstructive Sleep Apnea (OSA)" },
          ].map(({ slug, name }) => {
            const image = serviceImages[slug];
            return (
              <div
                key={slug}
                className="group relative bg-white rounded-2xl overflow-hidden border border-border-mid hover:border-primary hover:shadow-xl hover:shadow-primary/10 transition-colors duration-300 flex flex-col"
              >
                {image && (
                  <div className="relative h-52 w-full overflow-hidden bg-pink-tint/40">
                    <Image
                      src={image}
                      alt={`${name} service at Sure Smile Dental Clinic, Khar West`}
                      fill
                      className="object-cover grayscale-[15%] contrast-[1.02] saturate-[0.9] group-hover:grayscale-0 group-hover:saturate-100 group-hover:scale-105 transition-all duration-500 ease-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent" />
                  </div>
                )}

                <div className="p-8 pt-10 flex flex-col flex-1">
                  <h3 className="font-display-hero text-2xl font-bold text-deep-neutral mb-4">
                    {name}
                  </h3>
                  <Link
                    href={`/services/${slug}`}
                    className="inline-flex items-center gap-2 text-primary font-nav-link text-sm font-semibold uppercase tracking-[0.1em] hover:gap-3 transition-all duration-300"
                  >
                    Explore {name}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </main>
  );
}
