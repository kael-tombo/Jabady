import { Metadata } from 'next';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Cookie Policy | Jabady Consulting',
  description: 'Cookie Policy for Jabady Consulting website.',
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" role="main" className="flex-1">
        <div className="bg-[#F5F7FA] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Breadcrumbs items={[{ label: 'Cookie Policy', href: '/legal/cookies' }]} />
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight mb-8">Cookie Policy</h1>
          <p className="text-sm text-[#6B7280] mb-8">Last updated: June 2026</p>

          <div className="prose prose-gray max-w-none space-y-6 text-[#374151] leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">1. What Are Cookies</h2>
              <p>Cookies are small text files that are stored on your device when you visit our website. They help us improve your browsing experience, understand how you use our site, and serve you relevant content.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">2. How We Use Cookies</h2>
              <p>We use cookies for essential website functionality (such as remembering your preferences), analytics (to understand how visitors interact with our site), and performance optimization. We do not use cookies for advertising tracking.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">3. Managing Cookies</h2>
              <p>You can control and manage cookies through your browser settings. Most browsers allow you to refuse or accept cookies, delete existing cookies, and set preferences for certain websites. Please note that removing or blocking cookies may impact your user experience and parts of our website may no longer be fully accessible.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">4. Contact</h2>
              <p>For questions about our use of cookies, please contact us at <a href="mailto:contact@jabady.com" className="text-[#00B8FF] hover:underline">contact@jabady.com</a>.</p>
            </section>
          </div>
        </div>
      </main>
      <div className="mt-auto"><Footer /></div>
    </div>
  );
}
