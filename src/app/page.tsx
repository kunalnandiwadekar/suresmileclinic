import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Services from "@/components/sections/Services";
import Technology from "@/components/sections/Technology";
import Doctors from "@/components/sections/Doctors";
import Testimonials from "@/components/sections/Testimonials";
import FAQSection from "@/components/sections/FAQSection";
import Location from "@/components/sections/Location";
import Footer from "@/components/layout/Footer";
import DoctorsStructuredData from "@/components/DoctorsStructuredData";
import { HAS_POSTS } from "@/data/blogPosts";

export default function HomePage() {
  return (
    <>
      <Navbar showBlog={HAS_POSTS} />

      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <DoctorsStructuredData />
        <Doctors />
        <Testimonials />
        <Technology />
        <FAQSection />
        <Location />
      </main>

      <Footer />
    </>
  );
}
