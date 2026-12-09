import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import AboutContent from "./AboutContent";
import { HAS_POSTS } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "About Sure Smile Dental Clinic, Khar West, Mumbai",
  description: "Learn about Sure Smile Dental Clinic in Khar West, Mumbai. Led by Dr. Maitreyee Dhanjani and Dr. Vishal Dhanjani.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-surface">
        <section className="py-section-padding-v-desktop px-margin-mobile lg:px-margin-desktop">
          <Container className="max-w-4xl">
            <AboutContent />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
