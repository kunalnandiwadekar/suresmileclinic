import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_CONFIG, DOCTOR_CREDENTIALS } from "@/constants/site";
import { blogPosts, getPostBySlug, hasPosts, getReadingTime, type BlogPost } from "@/data/blogPosts";
import { isBlogVisible } from "@/lib/blogVisibility";
import BlogPostContent from "@/components/blog/BlogPostContent";
import ReadingProgressBar from "@/components/blog/ReadingProgressBar";
import TableOfContents from "@/components/blog/TableOfContents";
import CopyLinkButton from "@/components/blog/CopyLinkButton";
import { doctors } from "@/data/doctors";
import { servicesContent } from "@/data/servicesContent";
import Image from "next/image";
import path from "path";
import fs from "fs";

export async function generateStaticParams() {
  if (!isBlogVisible()) return [];
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  // Check if cover image exists
  const imageExists = (imagePath: string): boolean => {
    if (!imagePath) return false;
    try {
      const fullPath = path.join(process.cwd(), 'public', imagePath);
      return fs.existsSync(fullPath);
    } catch {
      return false;
    }
  };

  const ogImage = post.coverImage && imageExists(post.coverImage) 
    ? `https://www.suresmileclinic.com${post.coverImage}`
    : undefined;

  return {
    title: `${post.title} | ${SITE_CONFIG.name}`,
    description: post.description,
    alternates: {
      canonical: `https://www.suresmileclinic.com/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | ${SITE_CONFIG.name}`,
      description: post.description,
      url: `https://www.suresmileclinic.com/blog/${slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: post.coverAlt || post.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | ${SITE_CONFIG.name}`,
      description: post.description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  if (!isBlogVisible()) notFound();
  
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const showBlog = hasPosts();

  // Get author role and credentials without placeholders
  const doctor = doctors.find((d) => d.name === post.author);
  const authorRole = doctor?.experience?.split(" · ")[1] || "";
  const doctorKey = post.author.toLowerCase().includes("maitreyee") ? "maitreyee" : "vishal";
  const creds = DOCTOR_CREDENTIALS[doctorKey as keyof typeof DOCTOR_CREDENTIALS];
  
  const authorParts = [post.author];
  if (authorRole) authorParts.push(authorRole);
  if (creds?.qualification && !creds.qualification.includes("[") && !creds.qualification.includes("]")) {
    authorParts.push(creds.qualification);
  }
  if (creds?.regNo && !creds.regNo.includes("[") && !creds.regNo.includes("]")) {
    authorParts.push(`Reg. No. ${creds.regNo}`);
  }

  // Check if cover image exists for schema and rendering
  const imageExists = (imagePath: string): boolean => {
    if (!imagePath) return false;
    try {
      const fullPath = path.join(process.cwd(), 'public', imagePath);
      return fs.existsSync(fullPath);
    } catch {
      return false;
    }
  };

  const postCoverSrc = post.coverImage && imageExists(post.coverImage) ? post.coverImage : null;
  const ogImage = postCoverSrc ? `https://www.suresmileclinic.com${postCoverSrc}` : undefined;

  // Get related service name
  const relatedService = post.relatedServiceSlugs.length > 0 
    ? servicesContent.find((s) => s.slug === post.relatedServiceSlugs[0])
    : null;

  // Generate TOC headings from content
  const tocHeadings = post.content.map((section, index) => ({
    id: (section.heading ?? "").toLowerCase().replace(/\s+/g, "-"),
    text: section.heading,
  }));

  // Get other posts for "More Articles" with image existence check
  const otherPosts = blogPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3)
    .map((p) => ({
      ...p,
      coverSrc: p.coverImage && imageExists(p.coverImage) ? p.coverImage : null,
    })) as (BlogPost & { coverSrc: string | null })[];

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getAuthorInitials = (name: string): string => {
    // Remove "Dr." prefix and any other titles
    const cleanName = name.replace(/^(Dr\.?|Prof\.?|Mr\.?|Ms\.?|Mrs\.?)\s*/i, "");
    const parts = cleanName.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return cleanName.slice(0, 2).toUpperCase();
  };

  const getAuthorQualification = (name: string): string => {
    if (name.includes("Vishal")) return "MDS, Orthodontics & Dentofacial Orthopaedics";
    if (name.includes("Maitreyee")) return "MDS";
    return "";
  };

  const schema: any = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: authorParts.join(", "),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: "https://www.suresmileclinic.com",
    },
    mainEntityOfPage: `https://www.suresmileclinic.com/blog/${slug}`,
  };

  // Add image to schema if it exists
  if (postCoverSrc) {
    schema.image = `https://www.suresmileclinic.com${postCoverSrc}`;
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.suresmileclinic.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.suresmileclinic.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.suresmileclinic.com/blog/${slug}`,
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
      <ReadingProgressBar />
      <Navbar showBlog={showBlog} />
      <main className="min-h-screen bg-surface pt-24 lg:pt-28 pb-8 sm:py-14 relative overflow-x-clip">
        {/* Subtle Ambient Orbs */}
        <div className="pointer-events-none absolute -top-28 right-0 w-96 h-96 rounded-full bg-pink-200/25 blur-3xl hidden sm:block"></div>
        <div className="pointer-events-none absolute top-[540px] -left-24 w-80 h-80 rounded-full bg-blog-rose/10 blur-3xl hidden sm:block"></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Top Breadcrumb & Share Strip */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <a
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-blog-rose hover:text-blog-rose-dark transition-colors group"
            >
              <span className="w-7 h-7 rounded-full bg-white border border-blog-rose/20 flex items-center justify-center group-hover:-translate-x-0.5 transition-transform shadow-2xs">
                <ArrowLeft size={14} />
              </span>
              <span>BACK TO BLOG</span>
            </a>
            <div className="flex items-center gap-2">
              <CopyLinkButton url={`https://www.suresmileclinic.com/blog/${slug}`} />
            </div>
          </div>

          {/* Split Hero Card */}
          <header className="bg-white rounded-[32px] border border-blog-rose/15 p-6 sm:p-10 lg:p-12 shadow-[0_18px_45px_-18px_rgba(43,17,26,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] uppercase text-blog-rose bg-blog-rose-soft px-3.5 py-1.5 rounded-full border border-blog-rose/15">
                    <span className="w-1.5 h-1.5 rounded-full bg-blog-rose"></span>
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-blog-cream px-3 py-1.5 rounded-full border border-blog-rose/10">
                    🕒 {getReadingTime(post)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-blog-cream px-3 py-1.5 rounded-full border border-blog-rose/10">
                    Published {formatDate(post.publishedAt)}
                  </span>
                </div>

                <h1 className="font-display-hero text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.06] text-deep-neutral tracking-tight">
                  {post.title}
                </h1>

                <p className="mt-4 text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
                  {post.description}
                </p>
              </div>

              {/* Author Pill */}
              <div className="mt-7 pt-6 border-t border-blog-rose/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blog-rose to-blog-rose-dark text-white flex items-center justify-center font-display-hero font-bold text-lg shrink-0 shadow-sm ring-4 ring-blog-rose-soft">
                    {getAuthorInitials(post.author)}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-blog-rose">Written by</p>
                    <Link href={`/doctors/${doctor?.slug || ''}`} className="text-xs sm:text-sm font-bold text-deep-neutral leading-snug hover:text-blog-rose transition-colors">
                      {post.author}
                    </Link>
                    <p className="text-[11px] text-on-surface-variant">
                      {getAuthorQualification(post.author)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[24px] overflow-hidden border border-blog-rose/20 bg-gradient-to-br from-[#F7F9FC] via-[#EEF3F8] to-[#F9ECF1] p-5 sm:p-6 shadow-inner">
                <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-white/80"></div>
                <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-semibold text-deep-neutral/70 bg-white/85 backdrop-blur-xs px-2.5 py-1 rounded-full border border-blog-rose/10">
                    Khar West, Mumbai
                  </span>
                </div>
                {postCoverSrc ? (
                  <Image
                    src={postCoverSrc}
                    alt={post.coverAlt || post.title}
                    width={480}
                    height={265}
                    className="w-full h-auto drop-shadow-md relative z-10 my-1"
                    priority
                  />
                ) : (
                  <div className="w-full h-[265px] bg-gradient-to-br from-[#F7F9FC] via-[#EEF3F8] to-[#F9ECF1] relative z-10 my-1 rounded-lg" />
                )}
              </div>
            </div>
          </header>

          {/* Main 2-Column Editorial Body + Sticky Sidebar */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Article Content (8 cols) */}
            <div className="lg:col-span-8">
              <BlogPostContent post={post} slug={slug} authorName={post.author} />
            </div>

            {/* Right: Sticky Sidebar (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-20 lg:self-start z-20 space-y-6">
              <TableOfContents headings={tocHeadings} />

              {/* Doctor Card */}
              <div className="bg-white rounded-[24px] border border-blog-rose/15 p-5 shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-blog-rose-soft text-blog-rose font-display-hero font-bold text-base flex items-center justify-center shrink-0">
                    {getAuthorInitials(post.author)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-deep-neutral">{post.author}</p>
                    <p className="text-[11px] text-on-surface-variant">{getAuthorQualification(post.author)}</p>
                  </div>
                </div>
                <div className="mt-3.5 pt-3.5 border-t border-blog-rose/10 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="bg-blog-cream rounded-xl p-2.5">
                    <span className="block text-on-surface-variant">Consultation</span>
                    <span className="font-bold text-deep-neutral">₹500</span>
                  </div>
                  <div className="bg-blog-cream rounded-xl p-2.5">
                    <span className="block text-on-surface-variant">Location</span>
                    <span className="font-bold text-deep-neutral">Khar West</span>
                  </div>
                </div>
              </div>

              {/* Related Service Card */}
              {relatedService && (
                <div className="bg-white rounded-[24px] border border-blog-rose/15 p-5 shadow-2xs">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-blog-rose bg-blog-rose/10 px-2.5 py-1 rounded-full">
                    Related Service
                  </span>
                  <h3 className="mt-3 font-display-hero text-lg font-semibold leading-snug text-deep-neutral">
                    Learn More
                  </h3>
                  <a
                    href={`/services/${relatedService.slug}`}
                    className="mt-3 block text-sm text-blog-rose hover:text-blog-rose-dark font-medium transition-colors"
                  >
                    Read about {relatedService.name} →
                  </a>
                </div>
              )}

              {/* CTA Card */}
              <div className="bg-gradient-to-br from-blog-espresso via-[#3A1623] to-blog-rose-dark text-white rounded-[26px] p-6 shadow-lg relative overflow-hidden">
                <div className="pointer-events-none absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-pink-400/15 blur-xl"></div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-pink-300 bg-white/10 px-2.5 py-1 rounded-full">
                  Khar West, Mumbai
                </span>
                <h3 className="mt-3 font-display-hero text-2xl font-semibold leading-snug">
                  Book a Consultation
                </h3>
                <p className="mt-2 text-xs text-white/80 leading-relaxed">
                  Get a personalized evaluation with Dr. Vishal Dhanjani.
                </p>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tracking="whatsapp_click"
                  data-location="blog-sidebar"
                  className="mt-5 w-full bg-white text-blog-espresso hover:bg-blog-rose-soft text-xs font-bold py-3.5 px-4 rounded-full transition-colors shadow-sm inline-block text-center"
                >
                  Book Consultation →
                </a>
              </div>
            </aside>
          </div>

          {/* Bottom: More Articles */}
          {otherPosts.length > 0 && (
            <section className="mt-16 pt-10 border-t border-blog-rose/15">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-blog-rose">Continue Reading</span>
                  <h2 className="font-display-hero text-3xl font-semibold text-deep-neutral">More Articles</h2>
                </div>
                <a
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blog-rose hover:text-blog-rose-dark bg-white border border-blog-rose/20 px-4 py-2 rounded-full shadow-2xs transition-colors"
                >
                  View All Articles <span>→</span>
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherPosts.map((otherPost) => (
                  <a
                    key={otherPost.slug}
                    href={`/blog/${otherPost.slug}`}
                    className="group block bg-white rounded-[24px] border border-blog-rose/15 overflow-hidden transition-all duration-350 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(157,43,82,0.18)] hover:border-blog-rose/45 flex flex-col shadow-2xs"
                  >
                    <div className="aspect-video relative bg-gradient-to-br from-[#F1F5F9] via-[#E8EEF5] to-[#DCE4EE] overflow-hidden">
                      {otherPost.coverSrc ? (
                        <Image
                          src={otherPost.coverSrc}
                          alt={otherPost.coverAlt || otherPost.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] via-[#E8EEF5] to-[#DCE4EE]" />
                      )}
                      <span className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur text-[10px] font-bold uppercase tracking-wider text-blog-rose px-2.5 py-1 rounded-full">
                        {otherPost.category}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-blog-rose">
                          {otherPost.category} <span className="text-on-surface-variant font-normal normal-case">• {getReadingTime(otherPost)}</span>
                        </div>
                        <h3 className="mt-2 font-display-hero text-xl font-semibold text-deep-neutral group-hover:text-blog-rose transition-colors">
                          {otherPost.title}
                        </h3>
                        <p className="mt-2 text-xs text-on-surface-variant line-clamp-2">
                          {otherPost.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-blog-rose/10 flex items-center justify-between text-xs font-bold text-blog-rose">
                        <span>Read guide</span>
                        <span>→</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Contact Info */}
          <section className="mt-16 py-8 px-margin-mobile lg:px-margin-desktop">
            <div className="max-w-6xl mx-auto text-center text-sm text-on-surface-variant/70">
              <p>{SITE_CONFIG.address}</p>
              <p className="mt-1">{SITE_CONFIG.phoneDisplay}</p>
              <p className="mt-1">Treatment visits start from ₹4,000; consultation ₹500</p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
