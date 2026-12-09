"use client";

import { useEffect, useState } from "react";

export default function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progressPercent = Math.min((scrolled / documentHeight) * 100, 100);
      setProgress(progressPercent);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-blog-rose-soft">
      <div
        className="h-full bg-gradient-to-r from-blog-rose via-pink-500 to-blog-rose-dark transition-all duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
