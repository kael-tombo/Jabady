import { Metadata } from 'next';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Privacy Policy | Jabady Consulting',
  description: 'Privacy Policy for Jabady Consulting services.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" role="main" className="flex-1">
        <div className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Breadcrumbs items={[{ label: 'Privacy Policy', href: '/legal/privacy' }]} />
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0A0A0F] tracking-tight mb-8">Privacy Policy</h1>
          <p className="text-sm text-[#71717A] mb-8">Last updated: June 2026</p>

          <div className="prose prose-gray max-w-none space-y-6 text-[#374151] leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-[#0A0A0F] mb-3">1. Information We Collect</h2>
              <p>We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or engage with our services. This may include your name, email address, phone number, company name, and any other information you choose to provide.</p>
              <p>We also automatically collect certain information when you visit our website, including your IP address, browser type, operating system, referring URLs, and information about how you interact with our website.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0A0F] mb-3">2. How We Use Your Information</h2>
              <p>We use the information we collect to provide, maintain, and improve our services, communicate with you about projects, send you technical notices and updates, respond to your inquiries, and protect the rights and safety of Jabady Consulting and our users.</p>
              <p>We may also use the information to send you marketing communications, which you can opt out of at any time by following the unsubscribe instructions in the communication.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0A0F] mb-3">3. Information Sharing</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist us in operating our website and conducting our business, as long as they agree to keep this information confidential. We may also release information when we believe release is appropriate to comply with the law, enforce our site policies, or protect our or others&apos; rights, property, or safety.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0A0F] mb-3">4. Data Security</h2>
              <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0A0F] mb-3">5. Cookies</h2>
              <p>We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0A0F] mb-3">6. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:contact@jabady.com" className="text-[#06B6D4] hover:underline">contact@jabady.com</a>.</p>
            </section>
          </div>
        </div>
      </main>
      <div className="mt-auto"><Footer /></div>
    </div>
  );
}
