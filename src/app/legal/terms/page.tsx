import { Metadata } from 'next';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Terms of Service | Jabady Consulting',
  description: 'Terms of Service for Jabady Consulting services.',
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" role="main" className="flex-1">
        <div className="bg-[#F5F7FA] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Breadcrumbs items={[{ label: 'Terms of Service', href: '/legal/terms' }]} />
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight mb-8">Terms of Service</h1>
          <p className="text-sm text-[#6B7280] mb-8">Last updated: June 2026</p>

          <div className="prose prose-gray max-w-none space-y-6 text-[#374151] leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">1. Acceptance of Terms</h2>
              <p>By accessing or using the services provided by Jabady Consulting, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">2. Services</h2>
              <p>Jabady Consulting provides AI, automation, data intelligence, and software development consulting services. The specific scope of services will be outlined in individual service agreements or statements of work.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">3. Client Responsibilities</h2>
              <p>Clients are responsible for providing accurate information, timely access to required systems and personnel, and timely review and approval of deliverables. Delays caused by client-side factors may affect project timelines and costs.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">4. Intellectual Property</h2>
              <p>Unless otherwise agreed in writing, custom work product created specifically for a client shall be owned by the client upon full payment. Jabady Consulting retains the right to use general knowledge, skills, and experience gained during the engagement.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">5. Confidentiality</h2>
              <p>Both parties agree to maintain the confidentiality of proprietary and sensitive information shared during the course of the engagement. This obligation survives the termination of any service agreement.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">6. Limitation of Liability</h2>
              <p>Jabady Consulting shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to the services provided, regardless of the cause of action or the theory of liability.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0B1F3B] mb-3">7. Contact</h2>
              <p>For questions about these Terms of Service, please contact us at <a href="mailto:contact@jabady.com" className="text-[#00B8FF] hover:underline">contact@jabady.com</a>.</p>
            </section>
          </div>
        </div>
      </main>
      <div className="mt-auto"><Footer /></div>
    </div>
  );
}
