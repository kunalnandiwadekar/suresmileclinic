"use client";

import { CheckCircle } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";
import type { BlogPost } from "@/data/blogPosts";
import { servicesContent } from "@/data/servicesContent";
import Image from "next/image";
import Link from "next/link";
import { getReadingTime } from "@/data/blogPosts";
import CopyQuestionsButton from "@/components/blog/CopyQuestionsButton";

interface BlogPostContentProps {
  post: BlogPost;
  slug: string;
  authorName?: string;
}

export default function BlogPostContent({ post, slug, authorName }: BlogPostContentProps) {
  const relatedServices = servicesContent.filter((service) =>
    post.relatedServiceSlugs.includes(service.slug)
  );

  const stripDoctorNotes = (text: string) => {
    return text.replace(/\[DOCTOR TO CONFIRM[^\]]*\]/g, "");
  };

  const isPriceCallout = (text: string) => {
    return text.includes("₹") || text.includes("price range") || text.includes("Single-tooth implants");
  };

  const isChecklist = (heading?: string) => {
    const h = (heading ?? "").toLowerCase();
    return h.startsWith("questions to ask") || h.startsWith("signs");
  };

  const isKeyDifferences = (heading?: string) => {
    return (heading ?? "").toLowerCase().includes("key differences");
  };

  const isShortSection = (body: string) => {
    const wordCount = body.split(/\s+/).length;
    return wordCount < 70;
  };

  // Group sections for twin card layout
  const sectionsToRender = [];
  let i = 0;
  
  while (i < post.content.length) {
    const section = post.content[i];
    if (!section) {
      i++;
      continue;
    }
    const isHowDoYouDecide = (section.heading ?? "").toLowerCase().startsWith("how do you decide");
    const isFinalChecklist = isChecklist(section.heading) && i === post.content.length - 1;
    
    // Special sections always render as full-width cards
    if (isChecklist(section.heading) || isKeyDifferences(section.heading) || isHowDoYouDecide || isFinalChecklist || section.image) {
      sectionsToRender.push({ type: 'single', section, index: i });
      i++;
    } else if (isShortSection(section.body)) {
      // Check if next section is also short and not special
      const nextSection = post.content[i + 1];
      const nextIsHowDoYouDecide = (nextSection?.heading ?? "").toLowerCase().startsWith("how do you decide");
      const nextIsFinalChecklist = isChecklist(nextSection?.heading) && (i + 1) === post.content.length - 1;
      const nextIsSpecial = isChecklist(nextSection?.heading) || isKeyDifferences(nextSection?.heading) || nextIsHowDoYouDecide || nextIsFinalChecklist || nextSection?.image;
      
      if (nextSection && isShortSection(nextSection.body) && !nextIsSpecial) {
        // Group as twin pair
        sectionsToRender.push({ type: 'twin', section1: section, section2: nextSection, index1: i, index2: i + 1 });
        i += 2;
      } else {
        // Render as single
        sectionsToRender.push({ type: 'single', section, index: i });
        i++;
      }
    } else {
      // Render as single
      sectionsToRender.push({ type: 'single', section, index: i });
      i++;
    }
  }

  // Safety check: ensure all sections are accounted for
  const renderedSectionCount = sectionsToRender.reduce((acc, item) => {
    return acc + (item.type === 'twin' ? 2 : 1);
  }, 0);
  
  if (renderedSectionCount !== post.content.length) {
    throw new Error(`Section count mismatch: expected ${post.content.length} sections, but ${renderedSectionCount} will be rendered for post "${post.title}"`);
  }

  return (
    <div className="space-y-10">
      {sectionsToRender.map((item) => {
          if (item.type === 'twin') {
            const { section1, section2, index1, index2 } = item;
            if (!section1 || !section2) return null;
            const sectionId1 = (section1.heading ?? "").toLowerCase().replace(/\s+/g, "-");
            const sectionId2 = (section2.heading ?? "").toLowerCase().replace(/\s+/g, "-");
            const sectionNumber1 = String(index1 + 1).padStart(2, "0");
            const sectionNumber2 = String(index2 + 1).padStart(2, "0");
            
            return (
              <div key={section1.heading} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* First card */}
                <section
                  id={sectionId1}
                  className="scroll-mt-24 bg-white rounded-[26px] border border-blog-rose/15 p-6 sm:p-7 shadow-2xs relative overflow-hidden flex flex-col"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blog-rose-soft/60 rounded-bl-[48px] -z-0"></div>
                  <div className="relative z-10 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blog-espresso text-white font-display-hero font-bold text-base">
                        {sectionNumber1}
                      </span>
                    </div>
                    <h2 className="font-display-hero text-2xl sm:text-[28px] font-semibold text-deep-neutral leading-tight">
                      {section1.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {stripDoctorNotes(section1.body).split("\n\n").map((paragraph, i) => (
                        <p key={i} className="text-sm text-deep-neutral/85 leading-[1.78]">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </section>
                {/* Second card */}
                <section
                  id={sectionId2}
                  className="scroll-mt-24 bg-white rounded-[26px] border border-blog-rose/15 p-6 sm:p-7 shadow-2xs relative overflow-hidden flex flex-col"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-pink-50 rounded-bl-[48px] -z-0"></div>
                  <div className="relative z-10 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blog-rose text-white font-display-hero font-bold text-base">
                        {sectionNumber2}
                      </span>
                    </div>
                    <h2 className="font-display-hero text-2xl sm:text-[28px] font-semibold text-deep-neutral leading-tight">
                      {section2.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {stripDoctorNotes(section2.body).split("\n\n").map((paragraph, i) => (
                        <p key={i} className="text-sm text-deep-neutral/85 leading-[1.78]">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            );
          }
          
          // Single section rendering
          const { section, index } = item;
          if (!section) return null;
          const sectionId = (section.heading ?? "").toLowerCase().replace(/\s+/g, "-");
          const sectionNumber = String(index + 1).padStart(2, "0");
          const isHowDoYouDecide = (section.heading ?? "").toLowerCase().startsWith("how do you decide");
          const isFinalChecklist = isChecklist(section.heading) && index === post.content.length - 1;
          
          return (
            <section
              key={section.heading}
              id={sectionId}
              className={`scroll-mt-24 bg-white rounded-[28px] border border-blog-rose/20 p-6 sm:p-8 shadow-2xs relative overflow-hidden ${isHowDoYouDecide ? 'border-l-4 border-l-blog-rose' : ''}`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-blog-rose-soft/60 rounded-bl-[48px] -z-0"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blog-espresso text-white font-display-hero font-bold text-base">
                    {sectionNumber}
                  </span>
                  {isFinalChecklist && (
                    <CopyQuestionsButton 
                      questions={stripDoctorNotes(section.body).split("\n\n").filter((line) => line.trim())}
                      authorName={authorName || post.author}
                    />
                  )}
                </div>
                <h2 className={`font-display-hero font-semibold text-deep-neutral leading-tight ${isHowDoYouDecide ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[28px]'}`}>
                  {section.heading}
                </h2>
                {section.image && (
                  <div className="my-6">
                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-pink-tint">
                      <Image
                        src={section.image.src}
                        alt={section.image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 720px"
                      />
                    </div>
                    {section.image.caption && (
                      <p className="text-sm text-on-surface-variant/70 mt-2 italic text-center">
                        {section.image.caption}
                      </p>
                    )}
                  </div>
                )}
              {isChecklist(section.heading) ? (
                <>
                  <ul className={`mt-4 space-y-2.5 ${isFinalChecklist ? 'bg-gradient-to-b from-blog-rose-soft via-[#FDF5F8] to-white rounded-[28px] p-6 sm:p-8 border border-blog-rose/20' : ''}`}>
                    {stripDoctorNotes(section.body)
                      .split("\n\n")
                      .filter((line) => line.trim())
                      .map((item, i) => (
                        <li key={i} className="flex items-start gap-3 bg-white/90 rounded-2xl border border-blog-rose/15 p-3.5">
                          <span className="w-5 h-5 rounded-full bg-blog-rose text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs">✓</span>
                          <span className="text-sm text-deep-neutral/90 leading-snug">{item.trim()}</span>
                        </li>
                      ))}
                  </ul>
                </>
              ) : isKeyDifferences(section.heading) ? (
                <div className="space-y-4">
                  {stripDoctorNotes(section.body).split("\n\n").map((item, i) => {
                    const colonIndex = item.indexOf(":");
                    const label = colonIndex !== -1 ? item.slice(0, colonIndex).trim() : `Item ${i + 1}`;
                    const text = colonIndex !== -1 ? item.slice(colonIndex + 1).trim() : item.trim();
                    // Capitalize only first character of text
                    const capitalizedText = text.charAt(0).toUpperCase() + text.slice(1);
                    return (
                      <div key={i} className="rounded-2xl border border-blog-rose/15 bg-blog-cream/45 p-4 sm:p-5">
                        <div className="inline-flex w-fit items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blog-rose bg-blog-rose-soft px-3 py-1 rounded-full mb-3">
                          {String(i + 1).padStart(2, "0")} • {label}
                        </div>
                        <div className="bg-white rounded-xl border border-blog-rose/15 p-3.5 shadow-sm">
                          <p className="text-sm text-deep-neutral/90 leading-relaxed">{capitalizedText}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : isPriceCallout(section.body) ? (
                <div className="mt-4 bg-blog-cream border-l-4 border-blog-rose p-4 rounded-r-lg">
                  <p className="text-sm text-deep-neutral/85 leading-relaxed">
                    {stripDoctorNotes(section.body)}
                  </p>
                </div>
              ) : (
                <div className={`mt-4 space-y-4 ${isHowDoYouDecide ? 'text-[15px] sm:text-[16px] leading-[1.78]' : ''}`}>
                  {stripDoctorNotes(section.body).split("\n\n").map((paragraph, i) => {
                    if (paragraph.trim().startsWith("-")) {
                      return (
                        <ul key={i} className="space-y-2">
                          {paragraph
                            .split("\n")
                            .filter((line) => line.trim().startsWith("-"))
                            .map((item, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm text-deep-neutral/85 leading-relaxed">
                                <span className="text-blog-rose mt-1">•</span>
                                <span>{item.replace(/^\-\s*/, "").trim()}</span>
                              </li>
                            ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={i} className="text-sm text-deep-neutral/85 leading-[1.78]">
                        {paragraph}
                      </p>
                    );
                  })}
                  {/* Render steps if this is a "How do you decide" section and post has steps */}
                  {isHowDoYouDecide && post.steps && post.steps.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {post.steps.map((step, i) => (
                        <div key={i} className="bg-blog-cream/45 rounded-2xl border border-blog-rose/15 p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-6 h-6 rounded-full bg-blog-rose text-white flex items-center justify-center text-xs font-bold">
                              {i + 1}
                            </span>
                            <h3 className="font-bold text-sm text-deep-neutral">{step.title}</h3>
                          </div>
                          <p className="text-sm text-deep-neutral/80 leading-relaxed">{step.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Disclaimer Bar */}
      <div className="bg-white/75 rounded-2xl border border-blog-rose/10 px-5 py-4 flex items-start gap-3">
        <span className="text-blog-rose text-sm mt-0.5">ⓘ</span>
        <p className="text-xs italic text-on-surface-variant leading-relaxed">
          This article is for general information only and is not a substitute for a clinical examination or personalised medical advice. Please consult a qualified dentist about your own situation.
        </p>
      </div>

      {/* Related Services Card */}
      {relatedServices.length > 0 && (
        <div className="pt-1">
          <h3 className="font-display-hero text-2xl font-semibold text-deep-neutral mb-3">Related Services</h3>
          {relatedServices.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group block bg-white rounded-[24px] border border-blog-rose/20 p-6 flex items-center justify-between gap-4 transition-all duration-350 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-14px_rgba(157,43,82,0.18)] hover:border-blog-rose/45 shadow-2xs mb-4"
            >
              <div>
                <h4 className="font-display-hero text-2xl font-semibold text-deep-neutral group-hover:text-blog-rose transition-colors">
                  {service.name}
                </h4>
              </div>
              <span className="w-10 h-10 rounded-full bg-blog-rose-soft group-hover:bg-blog-rose group-hover:text-white text-blog-rose flex items-center justify-center font-bold text-lg shrink-0 transition-colors">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
