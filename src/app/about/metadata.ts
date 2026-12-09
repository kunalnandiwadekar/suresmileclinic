import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: `About Us | ${SITE_CONFIG.name}`,
  description: `Learn about ${SITE_CONFIG.name} in Khar West, Mumbai — our philosophy, specialities, and the team behind your smile.`,
  alternates: {
    canonical: "https://www.suresmileclinic.com/about",
  },
};
