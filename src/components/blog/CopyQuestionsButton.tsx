"use client";

import { useState } from "react";

interface CopyQuestionsButtonProps {
  questions: string[];
  authorName: string;
}

export default function CopyQuestionsButton({ questions, authorName }: CopyQuestionsButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = `Questions for ${authorName} (Sure Smile Dental Clinic):\n\n${questions.map((q, i) => `${i + 1}. ${q.trim()}`).join("\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blog-espresso hover:bg-blog-rose-dark px-3 py-1.5 rounded-full transition-colors shadow-sm"
    >
      {copied ? "Copied!" : "Copy questions"}
    </button>
  );
}
