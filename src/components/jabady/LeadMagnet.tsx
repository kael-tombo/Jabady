'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Download, ArrowRight, Loader2, FileText, Check } from 'lucide-react';
import Link from 'next/link';
import { resources } from '@/data/content';

/**
 * LeadMagnet — a compact lead capture widget for the hero section.
 * Offers a free downloadable resource in exchange for an email address.
 * Uses the newsletter API to store the email, then redirects to the resource.
 */
export default function LeadMagnet() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  // Use the first guide resource as the lead magnet
  const guide = resources.find((r) => r.type === 'guide') || resources[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'lead-magnet-hero' }),
      });
      const data = await res.json();

      if (res.ok) {
        setDone(true);
        toast.success('Guide unlocked!', {
          description: 'Check your inbox for the download link.',
        });
      } else {
        toast.error('Something went wrong', {
          description: data.error || 'Please try again.',
        });
      }
    } catch {
      toast.error('Network error', {
        description: 'Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#0D3B2E] text-white border border-[#F5A623]/20 shadow-lg">
        <Check className="w-5 h-5 text-[#F5A623]" />
        <div>
          <p className="text-sm font-semibold">Guide unlocked!</p>
          <p className="text-xs text-white/60">We sent the download link to your inbox.</p>
        </div>
        <Link
          href="/resources"
          className="ml-2 text-xs font-semibold text-[#F5A623] hover:text-white transition-colors"
        >
          Browse all →
        </Link>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <div className="relative">
          <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email for the free guide"
            required
            aria-label="Email address for free guide"
            className="w-full sm:w-72 pl-10 pr-4 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-ripple inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all text-sm disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Unlocking...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Get Free Guide
            </>
          )}
        </button>
      </form>
    </div>
  );
}
