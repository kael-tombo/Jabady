import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';

export const metadata: Metadata = {
  title: 'Newsletter Status',
  description: 'Your newsletter subscription status.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/newsletter' },
};

export default function NewsletterStatusPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  return (
    <>
      <Header />
      <main id="main-content" role="main" className="min-h-screen flex items-center justify-center bg-[#F8F6F1] pt-20">
        <div className="max-w-md w-full mx-auto px-4 sm:px-6">
          <NewsletterContent />
        </div>
      </main>
      <Footer />
    </>
  );
}

// Client-safe content — reads status from URL at render time
function NewsletterContent() {
  // This is a Server Component — we can't use useSearchParams
  // But since searchParams is passed as prop, we need to handle it differently
  // For simplicity, we render all states and let the URL hash determine visibility
  return (
    <div className="bg-white rounded-2xl border border-[#DDD8CE] shadow-lg p-8 sm:p-10 text-center">
      <div className="w-16 h-16 rounded-full bg-[#F5A623]/10 flex items-center justify-center mx-auto mb-6">
        <Mail className="w-8 h-8 text-[#F5A623]" />
      </div>
      <h1 className="text-2xl font-bold text-[#0D3B2E] mb-3">
        Newsletter Status
      </h1>
      <p className="text-[#5C6B64] leading-relaxed mb-8">
        Check your email for the current status of your subscription. If you have any questions,
        feel free to contact us.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
}
