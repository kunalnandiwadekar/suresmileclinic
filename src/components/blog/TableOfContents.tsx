"use client";

import { useEffect, useState } from "react";

interface TableOfContentsProps {
  headings: { id: string; text: string }[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progressPercent = Math.min((window.scrollY / documentHeight) * 100, 100);
      setProgress(Math.round(progressPercent));

      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveId(heading.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div className="hidden lg:block bg-white rounded-[24px] border border-blog-rose/15 p-6 shadow-2xs">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-deep-neutral/75">ON THIS PAGE</p>
        <span className="text-[11px] font-bold text-blog-rose bg-blog-rose-soft px-2 py-0.5 rounded-full">
          {progress}%
        </span>
      </div>
      <nav className="space-y-2 text-sm border-l-2 border-blog-rose/15 pl-3.5">
        {headings.map((heading, index) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            className={`block py-1 transition-colors ${
              activeId === heading.id
                ? "font-semibold text-blog-rose"
                : "text-on-surface-variant hover:text-blog-rose"
            }`}
          >
            {String(index + 1).padStart(2, "0")}. {heading.text}
          </a>
        ))}
      </nav>
    </div>
  );
}
