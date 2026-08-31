'use client';

import { useState } from 'react';
import { ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import { toast } from 'sonner';

/**
 * ArticleFeedback — a "Was this helpful?" widget at the bottom of blog posts.
 * Captures user sentiment without requiring a comment.
 */
export default function ArticleFeedback({ articleId }: { articleId: string }) {
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);

  const handleVote = (vote: 'up' | 'down') => {
    if (voted) return;
    setVoted(vote);
    // In production, this would POST to an API endpoint
    toast.success(vote === 'up' ? 'Thanks for the feedback!' : 'Thanks — we\'ll improve this article.');
  };

  return (
    <div className="mt-12 p-6 rounded-xl bg-[#F8F6F1] border border-[#DDD8CE] text-center">
      <p className="text-sm font-semibold text-[#0D3B2E] mb-4">Was this article helpful?</p>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => handleVote('up')}
          disabled={!!voted}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
            voted === 'up'
              ? 'border-[#F5A623] bg-[#F5A623]/10 text-[#F5A623]'
              : voted
              ? 'border-[#DDD8CE] text-[#9CA3AF] cursor-default'
              : 'border-[#DDD8CE] text-[#5C6B64] hover:border-[#F5A623]/30 hover:text-[#0D3B2E]'
          }`}
          aria-label="Yes, this was helpful"
        >
          {voted === 'up' ? <Check className="w-4 h-4" /> : <ThumbsUp className="w-4 h-4" />}
          <span className="text-sm font-medium">Yes</span>
        </button>
        <button
          onClick={() => handleVote('down')}
          disabled={!!voted}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
            voted === 'down'
              ? 'border-[#F5A623] bg-[#F5A623]/10 text-[#F5A623]'
              : voted
              ? 'border-[#DDD8CE] text-[#9CA3AF] cursor-default'
              : 'border-[#DDD8CE] text-[#5C6B64] hover:border-[#F5A623]/30 hover:text-[#0D3B2E]'
          }`}
          aria-label="No, this was not helpful"
        >
          {voted === 'down' ? <Check className="w-4 h-4" /> : <ThumbsDown className="w-4 h-4" />}
          <span className="text-sm font-medium">No</span>
        </button>
      </div>
      {voted && (
        <p className="text-xs text-[#9CA3AF] mt-3">
          {voted === 'up'
            ? 'Glad you found it useful! Share it with your team.'
            : 'Thanks for the feedback — we\'ll improve this content.'}
        </p>
      )}
    </div>
  );
}
