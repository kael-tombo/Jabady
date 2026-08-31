'use client';

import { Linkedin, Twitter, Link2, Share2 } from 'lucide-react';
import { toast } from 'sonner';

interface ShareButtonsProps {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: ShareButtonsProps) {
  const copyLink = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard?.writeText(url);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold text-[#9CA3AF] flex items-center gap-1">
        <Share2 className="w-3.5 h-3.5" />
        Share
      </span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-lg bg-[#F8F6F1] border border-[#DDD8CE] flex items-center justify-center text-[#5C6B64] hover:text-[#F5A623] hover:border-[#F5A623]/30 transition-colors"
        aria-label="Share on LinkedIn"
      >
        <Linkedin className="w-3.5 h-3.5" />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-lg bg-[#F8F6F1] border border-[#DDD8CE] flex items-center justify-center text-[#5C6B64] hover:text-[#F5A623] hover:border-[#F5A623]/30 transition-colors"
        aria-label="Share on Twitter"
      >
        <Twitter className="w-3.5 h-3.5" />
      </a>
      <button
        onClick={copyLink}
        className="w-8 h-8 rounded-lg bg-[#F8F6F1] border border-[#DDD8CE] flex items-center justify-center text-[#5C6B64] hover:text-[#F5A623] hover:border-[#F5A623]/30 transition-colors"
        aria-label="Copy link"
      >
        <Link2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
