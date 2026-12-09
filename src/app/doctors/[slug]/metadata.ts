import type { Metadata } from "next";
import { doctors } from "@/data/doctors";
import { SITE_CONFIG } from "@/constants/site";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doctor = doctors.find((d) => d.slug === slug);
  
  if (!doctor) {
    return {
      title: "Doctor Not Found",
    };
  }

  return {
    title: `${doctor.name} | ${SITE_CONFIG.name}`,
    description: doctor.bio,
    alternates: {
      canonical: `https://www.suresmileclinic.com/doctors/${slug}`,
    },
  };
}
