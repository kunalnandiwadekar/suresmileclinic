"use client";

import { useState, useMemo } from "react";
import type { BlogPost } from "@/data/blogPosts";
import Image from "next/image";
import Link from "next/link";

interface BlogFilterProps {
  posts: (BlogPost & { coverSrc: string | null })[];
}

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
  if (name.includes("Vishal")) return "MDS Orthodontics";
  if (name.includes("Maitreyee")) return "MDS";
  return "";
};

export default function BlogFilter({ posts }: BlogFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const cats = new Set(posts.map((post) => post.category));
    return Array.from(cats);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  // Sort by published date (newest first)
  const sortedPosts = useMemo(() => {
    return [...filteredPosts].sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }, [filteredPosts]);

  const featuredPost = sortedPosts[0];
  const remainingPosts = sortedPosts.slice(1);

  const getReadingTime = (post: BlogPost): string => {
    const wordCount = post.content.reduce((acc, section) => {
      return acc + section.body.split(/\s+/).length;
    }, 0);
    const minutes = Math.ceil(wordCount / 200);
    return `${minutes} min read`;
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <>
      {/* Glassmorphic Category Filter Dock */}
      <div className="bg-white/78 backdrop-blur-14 rounded-2xl sm:rounded-full border border-blog-rose/15 p-2 shadow-sm flex flex-wrap items-center gap-2">
        <button
          onClick={() => setSelectedCategory("All")}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
            selectedCategory === "All"
              ? "bg-gradient-to-r from-blog-rose to-blog-rose-dark text-white shadow-sm"
              : "text-deep-neutral/75 hover:bg-blog-rose-soft hover:text-blog-rose"
          }`}
        >
          All Articles <span className="ml-1 opacity-80 text-[11px]">({posts.length})</span>
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === category
                ? "bg-gradient-to-r from-blog-rose to-blog-rose-dark text-white shadow-sm"
                : "text-deep-neutral/75 hover:bg-blog-rose-soft hover:text-blog-rose"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured Article Card */}
      {featuredPost && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group block mt-9 bg-white rounded-[30px] border border-blog-rose/15 overflow-hidden transition-all duration-350 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(157,43,82,0.18)] hover:border-blog-rose/45 grid grid-cols-1 lg:grid-cols-12 shadow-[0_14px_34px_-16px_rgba(43,17,26,0.12)]"
        >
          {/* Left Visual Slot */}
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[370px] bg-gradient-to-br from-[#F7F9FC] via-[#EEF3F8] to-[#F9ECF1] overflow-hidden">
            {featuredPost.coverSrc ? (
              <Image
                src={featuredPost.coverSrc}
                alt={featuredPost.coverAlt || featuredPost.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#F7F9FC] via-[#EEF3F8] to-[#F9ECF1]" />
            )}
          </div>

          {/* Right Content Slot */}
          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-11 flex flex-col justify-between bg-gradient-to-b from-white to-blog-cream/50">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-wider uppercase text-blog-rose">
                <span className="bg-blog-rose-soft px-2.5 py-1 rounded-md">{featuredPost.category}</span>
                <span className="text-on-surface-variant/50">•</span>
                <span className="font-medium normal-case tracking-normal text-on-surface-variant">{getReadingTime(featuredPost)}</span>
              </div>

              <h2 className="mt-4 font-display-hero text-3xl sm:text-[38px] font-semibold leading-[1.12] text-deep-neutral group-hover:text-blog-rose transition-colors">
                {featuredPost.title}
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] text-on-surface-variant leading-relaxed line-clamp-3">
                {featuredPost.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-blog-rose/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blog-rose to-blog-rose-dark text-white flex items-center justify-center font-display-hero font-bold text-sm">
                  {getAuthorInitials(featuredPost.author)}
                </div>
                <div>
                  <p className="text-xs font-bold text-deep-neutral">By {featuredPost.author}</p>
                  <p className="text-[11px] text-on-surface-variant">{getAuthorQualification(featuredPost.author)} • {formatDate(featuredPost.publishedAt)}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blog-rose group-hover:bg-blog-rose-dark px-4 py-2 rounded-full transition-all">
                Read <span>→</span>
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* 3-Column Secondary Articles Grid */}
      {remainingPosts.length > 0 && (
        <section className="mt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {remainingPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block bg-white rounded-[24px] border border-blog-rose/15 overflow-hidden flex flex-col transition-all duration-350 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(157,43,82,0.18)] hover:border-blog-rose/45"
              >
                {/* 16:9 Visual Header */}
                <div className="aspect-video relative bg-gradient-to-br from-[#F1F5F9] via-[#E8EEF5] to-[#DCE4EE] overflow-hidden">
                  {post.coverSrc ? (
                    <Image
                      src={post.coverSrc}
                      alt={post.coverAlt || post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] via-[#E8EEF5] to-[#DCE4EE]" />
                  )}
                  <span className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur text-[10px] font-bold uppercase tracking-wider text-blog-rose px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="absolute top-3 right-3 z-10 bg-blog-espresso/80 text-white text-[10px] font-medium px-2.5 py-1 rounded-full">
                    {getReadingTime(post)}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-medium text-on-surface-variant">
                      <span>{formatDate(post.publishedAt)}</span>
                    </div>

                    <h3 className="mt-2 font-display-hero text-2xl font-semibold leading-snug text-deep-neutral group-hover:text-blog-rose transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                      {post.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-blog-rose/10 flex items-center justify-between text-xs font-bold text-blog-rose">
                    <span>Read article</span>
                    <span className="w-7 h-7 rounded-full bg-blog-rose-soft group-hover:bg-blog-rose group-hover:text-white flex items-center justify-center transition-colors">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
