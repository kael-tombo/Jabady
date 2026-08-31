'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Mail, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface NewsletterFormProps {
  source?: string;
  placeholder?: string;
  ctaLabel?: string;
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export default function NewsletterForm({
  source = 'website',
  placeholder = 'Your email address',
  ctaLabel = 'Subscribe',
  variant = 'dark',
  compact = false,
}: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: name || undefined, source }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setMessage(data.message || "You're subscribed!");
        toast.success('Subscribed!', {
          description: data.message || "Check your inbox for a welcome email.",
        });
        setEmail('');
        setName('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong.');
        toast.error('Subscription failed', {
          description: data.error || 'Please try again.',
        });
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
      toast.error('Network error', {
        description: 'Please check your connection and try again.',
      });
    }
  };

  const isDark = variant === 'dark';
  const inputClass = isDark
    ? 'border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:ring-[#F5A623]/30 focus:border-[#F5A623]'
    : 'border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:ring-[#F5A623]/30 focus:border-[#F5A623]';

  if (status === 'success') {
    return (
      <div
        role="status"
        className={`flex items-center gap-3 p-4 rounded-xl ${
          isDark ? 'bg-emerald-500/10 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
        }`}
      >
        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
        <div className="text-sm font-medium">
          {message}
          <button
            onClick={() => setStatus('idle')}
            className={`block mt-1 text-xs underline ${
              isDark ? 'text-emerald-300/70 hover:text-emerald-300' : 'text-emerald-700/70 hover:text-emerald-700'
            }`}
          >
            Subscribe another email
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      {!compact && (
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          aria-label="Your name (optional)"
          className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 transition-all duration-300 text-sm`}
        />
      )}
      <div className="relative">
        <Mail
          className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
            isDark ? 'text-white/40' : 'text-[#9CA3AF]'
          }`}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          aria-label="Email address"
          className={`w-full pl-10 pr-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 transition-all duration-300 text-sm`}
        />
      </div>
      {/* Honeypot field — hidden from humans */}
      <input
        type="text"
        name="website"
        value=""
        onChange={() => {}}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className={`btn-ripple w-full inline-flex items-center justify-center gap-2 px-4 py-3 font-semibold rounded-xl transition-all duration-300 text-sm disabled:opacity-60 disabled:cursor-not-allowed ${
          isDark
            ? 'bg-[#F5A623] text-white hover:bg-[#F5A623]/90'
            : 'bg-[#0D3B2E] text-white hover:bg-[#0D3B2E]/90'
        }`}
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Subscribing...
          </>
        ) : (
          <>
            {ctaLabel}
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
      {status === 'error' && (
        <div
          role="alert"
          className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
            isDark ? 'bg-red-500/10 text-red-300' : 'bg-red-50 text-red-700'
          }`}
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {message}
        </div>
      )}
      {!isDark && (
        <p className="text-xs text-[#9CA3AF]">
          We respect your inbox. Unsubscribe anytime.
        </p>
      )}
    </form>
  );
}

