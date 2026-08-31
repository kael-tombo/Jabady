import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { teamMembers, blogPosts } from '@/data/content';
import {
  ChevronRight, Linkedin, Award, BookOpen, Mic, ArrowRight,
} from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import {
  AnimatedSection, StaggerContainer, StaggerItem,
} from '@/components/jabady/AnimatedSection';

export const dynamicParams = false;

export function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

interface TeamMemberPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: TeamMemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) return {};

  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio,
    alternates: { canonical: `/team/${member.slug}` },
    openGraph: {
      type: 'profile',
      title: `${member.name} — ${member.role} | Jabady Consulting`,
      description: member.bio,
      url: `https://jabady.com/team/${member.slug}`,
    },
  };
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) notFound();

  const articles = blogPosts.filter((p) => p.authorSlug === member.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      worksFor: { '@type': 'Organization', name: 'Jabady Consulting' },
      ...(member.linkedin ? { sameAs: [member.linkedin] } : {}),
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main-content" role="main" className="flex-1 pt-28 pb-16">
        {/* Breadcrumb */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <nav aria-label="Breadcrumb" className="text-sm text-[#71717A] flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:text-[#0A0A0F]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/about" className="hover:text-[#0A0A0F]">About</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0A0A0F] font-medium">{member.name}</span>
          </nav>
        </div>

        {/* Header */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              {/* Avatar */}
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#0A0A0F] to-[#13131A] flex items-center justify-center text-white font-bold text-4xl flex-shrink-0">
                {member.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </div>

              <div className="flex-1 min-w-0">
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0A0A0F] tracking-tight mb-2">
                  {member.name}
                </h1>
                <p className="text-lg text-[#06B6D4] font-semibold mb-4">{member.role}</p>
                <p className="text-base text-[#71717A] leading-relaxed mb-6">{member.bio}</p>

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E4E4E7] text-sm font-semibold text-[#0A0A0F] hover:bg-[#FAFAFA] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                    Connect on LinkedIn
                  </a>
                )}
              </div>
            </div>
          </AnimatedSection>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: long bio */}
          <div className="lg:col-span-2 space-y-8">
            {member.longBio && member.longBio.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#0A0A0F] mb-4">Background</h2>
                <div className="space-y-4">
                  {member.longBio.map((para, i) => (
                    <p key={i} className="text-base text-[#71717A] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Articles by this author */}
            {articles.length > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-[#06B6D4]" />
                  <h2 className="text-xl font-bold text-[#0A0A0F]">Articles by {member.name.split(' ')[0]}</h2>
                </div>
                <div className="space-y-3">
                  {articles.map((article) => (
                    <Link
                      key={article.id}
                      href={`/blog/${article.id}`}
                      className="block p-5 rounded-xl bg-white border border-[#E4E4E7] hover:border-[#06B6D4]/40 transition-colors group"
                    >
                      <span className="text-xs font-semibold text-[#06B6D4]">{article.category}</span>
                      <h3 className="font-bold text-[#0A0A0F] group-hover:text-[#06B6D4] transition-colors mb-1">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#71717A] line-clamp-2">{article.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right column: sidebar */}
          <div className="space-y-6">
            {/* Expertise */}
            {member.expertise && member.expertise.length > 0 && (
              <section className="p-6 rounded-2xl bg-white border border-[#E4E4E7]">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[#71717A] mb-4">
                  Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#FAFAFA] text-[#0A0A0F] border border-[#E4E4E7]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {member.certifications && member.certifications.length > 0 && (
              <section className="p-6 rounded-2xl bg-white border border-[#E4E4E7]">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-[#06B6D4]" />
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#71717A]">
                    Certifications
                  </h3>
                </div>
                <ul className="space-y-2">
                  {member.certifications.map((cert) => (
                    <li key={cert} className="text-sm text-[#0A0A0F] flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] mt-1.5 flex-shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Speaking engagements */}
            {member.speakingEngagements && member.speakingEngagements.length > 0 && (
              <section className="p-6 rounded-2xl bg-white border border-[#E4E4E7]">
                <div className="flex items-center gap-2 mb-4">
                  <Mic className="w-4 h-4 text-[#06B6D4]" />
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#71717A]">
                    Speaking
                  </h3>
                </div>
                <ul className="space-y-3">
                  {member.speakingEngagements.map((event, i) => (
                    <li key={i} className="text-sm">
                      <p className="font-semibold text-[#0A0A0F]">{event.event}</p>
                      <p className="text-xs text-[#71717A] mt-0.5">{event.year}</p>
                      <p className="text-xs text-[#71717A] italic mt-1">{event.topic}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16">
          <ConversionCTA
            headline={`Work with ${member.name.split(' ')[0]} and the team`}
            subtext="Book a free consultation to discuss your project. We will bring the right expertise to your challenge."
            primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
            secondaryCta={{ label: 'See the Full Team', href: '/about#team' }}
            variant="navy"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
