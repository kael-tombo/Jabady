import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MapPin, Briefcase, Clock, ArrowRight, Heart, Plane, GraduationCap,
  TrendingUp, Users, Sparkles, CheckCircle2,
} from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import PageHero from '@/components/jabady/PageHero';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import {
  AnimatedSection, StaggerContainer, StaggerItem, SectionLabel,
} from '@/components/jabady/AnimatedSection';
import { jobOpenings } from '@/data/content';

export const metadata: Metadata = {
  title: 'Careers — Build the Future of AI & Automation',
  description:
    'Join Jabady Consulting — a remote-first team building production AI, automation, and digital transformation systems for ambitious businesses across Africa and beyond.',
  keywords: ['AI jobs Africa', 'automation engineer jobs', 'ML engineer jobs', 'remote tech jobs', 'Nairobi tech jobs'],
  alternates: { canonical: '/careers' },
  openGraph: {
    title: 'Careers — Jabady Consulting',
    description:
      'Remote-first AI, automation, and software engineering roles at Jabady Consulting.',
    url: 'https://jabady.com/careers',
  },
};

const values = [
  {
    icon: Sparkles,
    title: 'Outcomes over outputs',
    desc: 'We measure success by client impact, not billable hours. Every engagement has a clear success metric that we own.',
  },
  {
    icon: GraduationCap,
    title: 'Learn relentlessly',
    desc: 'Annual learning budget, conference attendance, certifications, and weekly brown-bag sessions. Growth is not optional.',
  },
  {
    icon: Users,
    title: 'Small team, big leverage',
    desc: 'We stay deliberately small so every voice matters. You will ship to production in week one — not quarter three.',
  },
  {
    icon: TrendingUp,
    title: 'Own your craft',
    desc: 'You own your work end-to-end. We trust you to make decisions, ship to production, and learn from outcomes.',
  },
];

const benefits = [
  { icon: Heart, label: 'Health insurance', desc: 'Covered for you and immediate family' },
  { icon: Plane, label: 'Remote-first', desc: 'Work from anywhere with quarterly team gatherings' },
  { icon: GraduationCap, label: 'Learning budget', desc: 'Annual allowance for courses, conferences, certifications' },
  { icon: TrendingUp, label: 'Equity participation', desc: 'Senior roles eligible after 12 months' },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main id="main-content" role="main" className="flex-1">
        <PageHero
          label="Careers"
          title="Build the future of **AI & automation**"
          subtitle="Join a remote-first team shipping production AI, automation, and digital transformation systems for ambitious businesses across Africa and beyond."
          description="We are deliberately small, deeply technical, and obsessively outcome-driven. If you want to ship real systems that create real business impact — not just demos — we should talk."
          primaryCta={{ label: 'See Open Roles', href: '#openings' }}
          secondaryCta={{ label: 'Send Open Application', href: '/contact' }}
        />

        <div className="bg-[#F8F6F1] border-b border-[#DDD8CE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: 'Careers', href: '/careers' }]} />
          </div>
        </div>

        {/* Values */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp" className="text-center max-w-3xl mx-auto mb-14">
              <SectionLabel>What we believe</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] mb-4">
                How we work
              </h2>
              <p className="text-lg text-[#5C6B64] leading-relaxed">
                The team you work with matters more than the brand on your business card.
                These are the values that shape every decision we make — from hiring to
                client engagements to Friday demos.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v) => (
                <StaggerItem key={v.title}>
                  <div className="p-6 rounded-2xl border border-[#DDD8CE] bg-white hover:shadow-md transition-shadow h-full">
                    <div className="w-12 h-12 rounded-xl bg-[#F5A623]/10 flex items-center justify-center mb-4">
                      <v.icon className="w-6 h-6 text-[#F5A623]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0D3B2E] mb-2">{v.title}</h3>
                    <p className="text-sm text-[#5C6B64] leading-relaxed">{v.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Benefits strip */}
        <section className="py-16 bg-[#0D3B2E] relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-10">
                <SectionLabel>What we offer</SectionLabel>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">Benefits & perks</h2>
              </div>
            </AnimatedSection>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {benefits.map((b) => (
                <StaggerItem key={b.label}>
                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 text-center">
                    <div className="w-10 h-10 rounded-lg bg-[#F5A623]/10 flex items-center justify-center mx-auto mb-3">
                      <b.icon className="w-5 h-5 text-[#F5A623]" />
                    </div>
                    <p className="font-bold text-white text-sm mb-1">{b.label}</p>
                    <p className="text-xs text-white/60 leading-relaxed">{b.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Open roles */}
        <section id="openings" className="py-20 bg-[#F8F6F1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
                <div>
                  <SectionLabel>Open roles</SectionLabel>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E]">
                    Find your next role
                  </h2>
                </div>
                <p className="text-sm text-[#5C6B64]">
                  {jobOpenings.length} open positions
                </p>
              </div>
            </AnimatedSection>

            <StaggerContainer className="space-y-4">
              {jobOpenings.map((job) => (
                <StaggerItem key={job.id}>
                  <Link
                    href={`/careers#${job.id}`}
                    className="block p-6 sm:p-7 rounded-2xl bg-white border border-[#DDD8CE] hover:border-[#F5A623]/40 hover:shadow-md transition-all group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <h3 className="text-xl font-bold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors">
                            {job.title}
                          </h3>
                          {job.remote && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/20">
                              Remote
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-[#5C6B64] flex-wrap">
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5" />
                            {job.department}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {job.type}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#F5A623] group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Detailed job descriptions */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {jobOpenings.map((job) => (
              <AnimatedSection key={job.id} variant="fadeUp" id={job.id}>
                <article className="scroll-mt-28">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D3B2E]/5 text-[#0D3B2E] text-xs font-bold uppercase tracking-wide mb-3">
                    {job.department}
                  </div>
                  <h2 className="text-3xl font-bold text-[#0D3B2E] mb-3">{job.title}</h2>
                  <p className="text-base text-[#5C6B64] leading-relaxed mb-6">{job.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                    <div className="p-3 rounded-lg bg-[#F8F6F1] border border-[#DDD8CE]">
                      <p className="text-xs text-[#9CA3AF] font-medium">Location</p>
                      <p className="text-sm font-semibold text-[#0D3B2E]">{job.location}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F8F6F1] border border-[#DDD8CE]">
                      <p className="text-xs text-[#9CA3AF] font-medium">Type</p>
                      <p className="text-sm font-semibold text-[#0D3B2E] capitalize">{job.type}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F8F6F1] border border-[#DDD8CE]">
                      <p className="text-xs text-[#9CA3AF] font-medium">Remote</p>
                      <p className="text-sm font-semibold text-[#0D3B2E]">{job.remote ? 'Yes' : 'No'}</p>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#0D3B2E] mb-3">What you will do</h3>
                  <ul className="space-y-2 mb-8">
                    {job.responsibilities.map((r, i) => (
                      <li key={i} className="flex gap-2 text-sm text-[#5C6B64] leading-relaxed">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#0D3B2E] mt-2" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="text-lg font-bold text-[#0D3B2E] mb-3">What we are looking for</h3>
                  <ul className="space-y-2 mb-8">
                    {job.requirements.map((r, i) => (
                      <li key={i} className="flex gap-2 text-sm text-[#5C6B64] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  {job.niceToHave && job.niceToHave.length > 0 && (
                    <>
                      <h3 className="text-lg font-bold text-[#0D3B2E] mb-3">Nice to have</h3>
                      <ul className="space-y-2 mb-8">
                        {job.niceToHave.map((r, i) => (
                          <li key={i} className="flex gap-2 text-sm text-[#5C6B64] leading-relaxed">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#F5A623] mt-2" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {job.benefits && job.benefits.length > 0 && (
                    <>
                      <h3 className="text-lg font-bold text-[#0D3B2E] mb-3">Benefits</h3>
                      <ul className="space-y-2 mb-8">
                        {job.benefits.map((r, i) => (
                          <li key={i} className="flex gap-2 text-sm text-[#5C6B64] leading-relaxed">
                            <Heart className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <Link
                    href={`/contact?subject=Application: ${encodeURIComponent(job.title)}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all"
                  >
                    Apply for this role
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              </AnimatedSection>
            ))}

            {/* Open application */}
            <AnimatedSection variant="fadeUp">
              <div className="p-8 rounded-2xl bg-[#F8F6F1] border border-[#DDD8CE]">
                <h3 className="text-xl font-bold text-[#0D3B2E] mb-2">
                  Don&apos;t see your role?
                </h3>
                <p className="text-sm text-[#5C6B64] mb-4 leading-relaxed">
                  We are always looking for exceptional people. If you are an engineer, designer,
                  or operator who shares our values and wants to ship real systems, send us an
                  open application — we read every one.
                </p>
                <Link
                  href="/contact?subject=Open application"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5A623] text-white font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-all text-sm"
                >
                  Send open application
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <ConversionCTA
          headline="Ready to build something that matters?"
          subtext="If our values resonate and you want to ship real systems with real impact, we would love to hear from you."
          primaryCta={{ label: 'See Open Roles', href: '#openings' }}
          secondaryCta={{ label: 'Contact the Team', href: '/contact' }}
          variant="navy"
        />
      </main>

      <Footer />
    </div>
  );
}
