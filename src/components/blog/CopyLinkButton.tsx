"use client";

import { useState } from "react";

interface CopyLinkButtonProps {
  url: string;
}

export default function CopyLinkButton({ url }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-neutral/80 hover:text-blog-rose bg-white border border-blog-rose/15 px-3.5 py-1.5 rounded-full shadow-2xs transition-colors"
    >
      <span>🔗</span> <span>{copied ? "Copied!" : "Share Article"}</span>
    </button>
  );
}
