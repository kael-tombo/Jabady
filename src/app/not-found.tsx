import Link from 'next/link';
import { Home, Search, ArrowRight } from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" role="main" className="min-h-screen flex items-center justify-center bg-[#F8F6F1] pt-20">
        <div className="max-w-md w-full mx-auto px-4 sm:px-6 text-center">
          {/* 404 */}
          <div className="relative mb-8">
            <h1 className="text-8xl sm:text-9xl font-bold text-[#0D3B2E]/10 tracking-tighter">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-bold text-gradient-navy-electric">404</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-[#0D3B2E] mb-3">
            Page Not Found
          </h2>
          <p className="text-[#5C6B64] leading-relaxed mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all"
            >
              <Home className="w-4 h-4" />
              Back to Home
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#DDD8CE] text-[#0D3B2E] font-semibold rounded-lg hover:bg-white transition-all"
            >
              <Search className="w-4 h-4" />
              Browse Services
            </Link>
          </div>

          {/* Quick links */}
          <div className="pt-8 border-t border-[#DDD8CE]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-4">
              Popular Pages
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              {[
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Careers', href: '/careers' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#5C6B64] hover:text-[#F5A623] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
