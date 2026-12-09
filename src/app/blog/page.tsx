import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/constants/site";
import { getAllPosts, hasPosts, type BlogPost } from "@/data/blogPosts";
import { isBlogVisible } from "@/lib/blogVisibility";
import BlogFilter from "@/components/blog/BlogFilter";
import path from "path";
import fs from "fs";

export const metadata: Metadata = {
  title: "Blog | Sure Smile Dental Clinic and Orthodontic Centre",
  description: "Dental health articles, tips, and insights from Sure Smile Dental Clinic in Khar West, Mumbai.",
  alternates: {
    canonical: "https://www.suresmileclinic.com/blog",
  },
  openGraph: {
    title: "Blog | Sure Smile Dental Clinic and Orthodontic Centre",
    description: "Dental health articles, tips, and insights from Sure Smile Dental Clinic in Khar West, Mumbai.",
    url: "https://www.suresmileclinic.com/blog",
  },
  robots: isBlogVisible() ? "index, follow" : "noindex, follow",
};

export default function BlogPage() {
  if (!isBlogVisible()) notFound();
  
  const posts = getAllPosts();
  const showBlog = hasPosts();

  // Check if cover images exist on server
  const imageExists = (imagePath: string): boolean => {
    if (!imagePath) return false;
    try {
      const fullPath = path.join(process.cwd(), 'public', imagePath);
      return fs.existsSync(fullPath);
    } catch {
      return false;
    }
  };

  const postsWithCoverSrc = posts.map((post) => ({
    ...post,
    coverSrc: post.coverImage && imageExists(post.coverImage) ? post.coverImage : null,
  })) as (BlogPost & { coverSrc: string | null })[];

  return (
    <>
      <Navbar showBlog={showBlog} />
      <main className="min-h-screen bg-surface">
        {/* Subtle Ambient Orbs */}
        <div className="pointer-events-none absolute -top-28 right-0 w-96 h-96 rounded-full bg-pink-200/25 blur-3xl hidden sm:block"></div>
        <div className="pointer-events-none absolute top-[540px] -left-24 w-80 h-80 rounded-full bg-blog-rose/10 blur-3xl hidden sm:block"></div>
        <section data-location="blog" className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-margin-mobile lg:px-margin-desktop bg-surface-off-white">
          <Container className="max-w-6xl">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-blog-rose font-nav-link text-sm font-semibold uppercase tracking-[0.14em] hover:text-blog-rose-dark transition-all mb-6"
            >
              <ArrowLeft size={16} />
              Back to Home
            </a>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-9">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase text-blog-rose mb-3 bg-blog-rose-soft px-3.5 py-1 rounded-full border border-blog-rose/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-blog-rose"></span>
                  <span>Sure Smile Blog</span>
                </div>
                <h1 className="font-display-hero text-[clamp(2.75rem,5vw,4.25rem)] leading-[1.03] text-deep-neutral">
                  Dental Health{" "}
                  <em className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blog-rose via-pink-600 to-blog-rose-dark">Articles</em>
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base lg:text-[17px] text-on-surface-variant leading-relaxed border-l-2 border-blog-rose/30 pl-4">
                  Expert insights, tips, and the latest in dental care from our experienced team at Sure Smile Dental Clinic.
                </p>
              </div>
            </div>

            {posts.length === 0 ? (
              <div className="bg-surface rounded-2xl p-12 lg:p-16 text-center border border-outline-variant/25">
                <h2 className="font-display-hero text-2xl lg:text-3xl text-deep-neutral mb-4">
                  Articles coming soon
                </h2>
                <p className="text-on-surface-variant text-base leading-relaxed">
                  We're working on helpful dental health articles. Check back soon for expert insights and tips.
                </p>
              </div>
            ) : (
              <>
                <BlogFilter posts={postsWithCoverSrc} />
                
                {/* Bottom Dark Banner CTA */}
                <section className="mt-14 bg-gradient-to-r from-blog-espresso via-[#3B1724] to-blog-rose-dark text-white rounded-[28px] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
                  <div className="pointer-events-none absolute -right-12 -bottom-16 w-64 h-64 rounded-full bg-pink-400/15 blur-2xl"></div>
                  <div className="max-w-xl relative z-10">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-pink-300 bg-white/10 px-3 py-1 rounded-full">
                      Khar West, Mumbai
                    </span>
                    <h2 className="mt-3 font-display-hero text-3xl sm:text-4xl font-semibold leading-tight">
                      Have a question about your smile?
                    </h2>
                    <p className="mt-2 text-sm text-white/80">
                      Treatment visits start from ₹4,000; consultation ₹500
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-tracking="whatsapp_click"
                    data-location="blog-banner"
                    className="relative z-10 bg-white text-blog-espresso hover:bg-blog-rose-soft font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-md transition-all shrink-0"
                  >
                    Book Your Visit →
                  </a>
                </section>
              </>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
