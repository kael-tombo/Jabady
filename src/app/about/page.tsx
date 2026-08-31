'use client';

import Link from 'next/link';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import PageHero from '@/components/jabady/PageHero';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import PartnersSection from '@/components/jabady/PartnersSection';
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
  SectionLabel,
} from '@/components/jabady/AnimatedSection';
import { teamMembers, siteConfig } from '@/data/content';

import {
  Lightbulb,
  Award,
  Handshake,
  Shield,
  Target,
  Minimize2,
  Rocket,
  Cpu,
  Zap,
  CheckCircle2,
  Users,
  Bot,
  Wrench,
  Linkedin,
  Building2,
  TrendingUp,
  Globe2,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const missionPillars = [
  {
    icon: Rocket,
    title: 'Strategy',
    color: '#F5A623',
    description:
      'We start every engagement by deeply understanding your business landscape, competitive pressures, and growth ambitions. Our strategic frameworks identify the highest-impact opportunities for transformation, ensuring that every dollar and hour invested delivers measurable returns. Strategy is not a phase we check off — it is the foundation that guides every decision, every technology choice, and every workflow we design.',
  },
  {
    icon: Cpu,
    title: 'Technology',
    color: '#0D3B2E',
    description:
      'Technology is the engine of transformation, and we choose it with surgical precision. From AI and machine learning platforms to cloud-native architectures and modern SaaS ecosystems, we select and implement the right tools for each unique challenge. We never force-fit a single vendor or platform — instead, we curate best-of-breed solutions that integrate seamlessly and scale effortlessly as your business grows.',
  },
  {
    icon: Zap,
    title: 'Automation',
    color: '#10B981',
    description:
      'Automation is where strategy meets execution at scale. We design intelligent workflows that eliminate repetitive tasks, reduce human error, and free your team to focus on high-value work. Whether it is end-to-end lead nurturing, automated reporting pipelines, or AI-powered customer service, our automation solutions deliver dramatic efficiency gains — often reducing manual work by 70% or more within the first quarter.',
  },
  {
    icon: CheckCircle2,
    title: 'Execution',
    color: '#F59E0B',
    description:
      'Ideas without execution are just wishes. Our team brings relentless focus on delivery — on time, on budget, and on impact. We use agile methodologies, transparent project management, and continuous stakeholder alignment to ensure every initiative crosses the finish line. Our 95% client retention rate is proof: we do not just start projects, we finish them with results that speak for themselves.',
  },
];

const differentiators = [
  {
    icon: Building2,
    label: 'Not an Agency',
    description:
      'Traditional agencies sell hours and headcount. They measure success by billable time, not business outcomes. We fundamentally reject that model. Jabady Consulting operates as a strategic transformation partner — we are invested in your results, not our timesheet. Every engagement is structured around measurable KPIs, and our compensation models are aligned with the value we create. When you win, we win. That alignment changes everything about how we approach problems, design solutions, and deliver outcomes. We do not pad projects with unnecessary work or recommend solutions that create dependency on our team. Our goal is always to build systems that your team can own and operate independently.',
  },
  {
    icon: Users,
    label: 'Not Freelancers',
    description:
      'Freelancers bring individual expertise but lack the depth, coordination, and accountability of a full-service team. A single specialist cannot architect your cloud infrastructure, design your data pipelines, build your AI models, automate your workflows, and ensure everything integrates seamlessly — but our team can. Jabady Consulting brings cross-functional teams of specialists who collaborate under a single strategic vision. Project management, quality assurance, knowledge transfer, and ongoing support are built into every engagement, not bolted on as afterthoughts. You get the agility of a specialist with the reliability and depth of an enterprise consultancy.',
  },
  {
    icon: Wrench,
    label: 'We Are Transformation Partners',
    description:
      'We do not just deliver projects and disappear. Jabady Consulting partners with businesses through their entire transformation journey — from initial strategy and discovery through implementation, optimization, and long-term evolution. We embed ourselves in your operations, understand your culture, and build solutions that your team will actually adopt and sustain. Our client success team ensures continuous improvement long after launch, tracking KPIs, identifying new optimization opportunities, and keeping your systems at peak performance. This partnership model is why 95% of our clients stay with us year after year, and why many of our engagements expand from a single automation project to company-wide digital transformation.',
  },
];

const coreValues = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We relentlessly pursue better ways to solve problems, combining cutting-edge technology with creative thinking to deliver solutions that redefine what is possible for our clients.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description:
      'We hold ourselves to the highest standards in every deliverable, every line of code, and every client interaction — because mediocrity is not in our vocabulary and good enough never is.',
  },
  {
    icon: Handshake,
    title: 'Partnership',
    description:
      'We succeed only when our clients succeed. Every engagement is a true partnership built on shared goals, transparent communication, and mutual accountability for outcomes.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description:
      'We give honest counsel, even when it is not what a client wants to hear. Trust is the foundation of every relationship we build, and we protect it with radical transparency and ethical practice.',
  },
  {
    icon: Target,
    title: 'Impact',
    description:
      'We measure our work by the tangible results it produces — cost savings, revenue growth, efficiency gains — not by hours billed or features shipped, but by real-world business impact.',
  },
  {
    icon: Minimize2,
    title: 'Simplicity',
    description:
      'We believe the best solutions are the simplest ones. We cut through complexity to build elegant systems that are easy to understand, maintain, and scale without constant expert intervention.',
  },
];

const stats = [
  {
    icon: Building2,
    value: siteConfig.stats.businessesServed,
    suffix: '+',
    label: 'Businesses Served',
    description: 'Companies across every major industry vertical trust us to drive their digital transformation.',
  },
  {
    icon: Bot,
    value: siteConfig.stats.automationsDeployed,
    suffix: '+',
    label: 'Automations Deployed',
    description: 'Production-grade automated workflows eliminating millions of manual hours annually.',
  },
  {
    icon: TrendingUp,
    value: siteConfig.stats.costReduction,
    suffix: '%',
    label: 'Avg. Cost Reduction',
    description: 'Our clients see dramatic cost savings within the first quarter of implementation.',
  },
  {
    icon: BarChart3,
    value: siteConfig.stats.projectsDelivered,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'End-to-end transformation projects completed on time, on budget, and on impact.',
  },
  {
    icon: Users,
    value: siteConfig.stats.teamMembers,
    suffix: '+',
    label: 'Team Members',
    description: 'Cross-functional specialists in AI, automation, data, cloud, and software engineering.',
  },
  {
    icon: Globe2,
    value: siteConfig.stats.countriesServed,
    suffix: '+',
    label: 'Countries Served',
    description: 'Global reach with local expertise — serving clients across Africa, Europe, and the Americas.',
  },
];

/* ------------------------------------------------------------------ */
/*  Counter Animation Hook                                             */
/* ------------------------------------------------------------------ */

import { useEffect, useRef, useState } from 'react';

function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const step = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { count, ref };
}

/* ------------------------------------------------------------------ */
/*  Stat Card — separate component so hook is at top level             */
/* ------------------------------------------------------------------ */

function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: number;
  suffix: string;
  label: string;
  description: string;
}) {
  const { count, ref } = useCountUp(value);

  return (
    <StaggerItem>
      <div
        ref={ref}
        className="bg-white/[0.04] backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-white/[0.06] text-center group hover:bg-white/[0.08] transition-all duration-300"
      >
        <div className="w-12 h-12 rounded-xl bg-[#F5A623]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#F5A623]/20 transition-colors">
          <Icon className="w-6 h-6 text-[#F5A623]" />
        </div>
        <p className="text-4xl lg:text-5xl font-bold text-white stat-counter mb-2">
          {count}
          <span className="text-[#F5A623]">{suffix}</span>
        </p>
        <p className="text-sm font-semibold text-white/70 mb-2">{label}</p>
        <p className="text-xs text-white/35 leading-relaxed">{description}</p>
      </div>
    </StaggerItem>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="min-h-screen">
        {/* ── Hero ── */}
        <PageHero
          label="About Us"
          title="We Build **Smarter** Businesses"
          subtitle="Jabady Consulting is a team of AI specialists, automation architects, and software engineers dedicated to helping companies transform operations, eliminate manual work, and scale without limits."
          description="Founded in Nairobi with a global reach, we combine strategic thinking with technical excellence to deliver transformation that sticks — measurable, sustainable, and built for the long haul."
          variant="light"
          primaryCta={{ label: 'Meet Our Team', href: '#team' }}
          secondaryCta={{ label: 'See Our Work', href: '/case-studies' }}
        />

        {/* ── Breadcrumbs ── */}
        <div className="bg-white border-b border-[#DDD8CE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: 'About', href: '/about' }]} />
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            OUR STORY
            ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 bg-white" aria-labelledby="story-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text */}
              <AnimatedSection variant="fadeLeft">
                <SectionLabel>Our Story</SectionLabel>
                <h2
                  id="story-heading"
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight leading-[1.15] mb-6"
                >
                  From a Single Vision to{' '}
                  <span className="text-gradient">Global Impact</span>
                </h2>
                <div className="space-y-5 text-[#5C6B64] leading-relaxed">
                  <p>
                    Jabady Consulting was born from a simple but powerful observation: too many
                    businesses — especially small and mid-sized enterprises — were being left behind
                    in the digital revolution. They knew they needed AI, automation, and modern
                    systems, but the consulting world was built for enterprises with enterprise
                    budgets. The gap between knowing you need transformation and actually achieving
                    it was enormous.
                  </p>
                  <p>
                    Our founder, Ahmed Jabady, experienced this gap firsthand while working with
                    businesses across East Africa. He saw brilliant entrepreneurs drowning in manual
                    processes, losing competitive ground to larger companies that could afford
                    dedicated technology teams, and missing growth opportunities simply because their
                    systems could not keep up with their ambition. The tools existed — the AI
                    platforms, the automation engines, the cloud infrastructure — but nobody was
                    making them accessible, practical, and results-driven for growing businesses.
                  </p>
                  <p>
                    That is why Jabady Consulting was founded: to bridge the gap between
                    enterprise-grade digital transformation and the businesses that need it most. We
                    built a model that is strategy-first, outcome-oriented, and relentlessly
                    practical. Every solution we design must answer three questions: Does it solve a
                    real problem? Can we measure the impact? Will the client be able to sustain and
                    build on it independently?
                  </p>
                  <p>
                    Today, we serve businesses across 12+ countries, from ambitious startups to
                    established enterprises. Our team of 25+ specialists has delivered over 200
                    automations, 120+ projects, and an average cost reduction of 65% for our
                    clients. But the number we are most proud of is our 95% client retention rate —
                    because it means the transformation we deliver is not just impressive on paper.
                    It is real, it is lasting, and it keeps growing.
                  </p>
                </div>
              </AnimatedSection>

              {/* Visual */}
              <AnimatedSection variant="fadeRight">
                <div className="relative">
                  {/* Decorative background */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-[#F5A623]/5 to-[#0D3B2E]/5 rounded-2xl" />
                  <div className="relative bg-[#F8F6F1] rounded-2xl p-8 lg:p-10">
                    {/* Mission & Vision cards */}
                    <div className="space-y-6">
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-[#DDD8CE]">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-[#0D3B2E] flex items-center justify-center">
                            <Target className="w-5 h-5 text-[#F5A623]" />
                          </div>
                          <h3 className="text-lg font-bold text-[#0D3B2E]">Our Mission</h3>
                        </div>
                        <p className="text-[#5C6B64] leading-relaxed text-sm">
                          To democratize access to enterprise-grade AI, automation, and digital
                          transformation — making it possible for every business, regardless of size
                          or budget, to build intelligent systems that eliminate manual work, reduce
                          costs dramatically, and unlock sustainable growth.
                        </p>
                      </div>
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-[#DDD8CE]">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-[#F5A623]/10 flex items-center justify-center">
                            <Lightbulb className="w-5 h-5 text-[#F5A623]" />
                          </div>
                          <h3 className="text-lg font-bold text-[#0D3B2E]">Our Vision</h3>
                        </div>
                        <p className="text-[#5C6B64] leading-relaxed text-sm">
                          A world where every business operates as an intelligent system — where
                          data drives decisions, automation handles the routine, AI amplifies human
                          capability, and people focus on the creative, strategic work that only
                          humans can do. We envision a future where technology serves business, not
                          the other way around.
                        </p>
                      </div>
                      {/* Quick stats */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#0D3B2E] rounded-xl p-5 text-center">
                          <p className="text-2xl font-bold text-[#F5A623] stat-counter">95%</p>
                          <p className="text-xs text-white/50 mt-1">Client Retention</p>
                        </div>
                        <div className="bg-[#0D3B2E] rounded-xl p-5 text-center">
                          <p className="text-2xl font-bold text-[#F5A623] stat-counter">12+</p>
                          <p className="text-xs text-white/50 mt-1">Countries</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            OUR MISSION — 4 PILLARS
            ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 bg-[#F8F6F1]" aria-labelledby="mission-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
              <SectionLabel>Our Mission</SectionLabel>
              <h2
                id="mission-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight leading-[1.15] mb-6"
              >
                Four Pillars of{' '}
                <span className="text-gradient">Transformation</span>
              </h2>
              <p className="text-lg text-[#5C6B64] leading-relaxed">
                Every transformation we deliver is built on four interlocking pillars. Together,
                they form a framework that ensures our solutions are strategically sound,
                technologically advanced, operationally automated, and relentlessly executed. Remove
                any one pillar, and the transformation collapses. With all four, it is unbreakable.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {missionPillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <StaggerItem key={pillar.title}>
                    <div className="bg-white rounded-2xl p-6 lg:p-8 h-full shadow-sm border border-[#DDD8CE] card-hover gradient-border group">
                      {/* Icon */}
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${pillar.color}10` }}
                      >
                        <Icon
                          className="w-7 h-7 transition-colors duration-300"
                          style={{ color: pillar.color }}
                        />
                      </div>

                      {/* Number */}
                      <span
                        className="text-5xl font-black stat-counter block mb-3"
                        style={{ color: `${pillar.color}15` }}
                      >
                        0{i + 1}
                      </span>

                      <h3 className="text-xl font-bold text-[#0D3B2E] mb-3">{pillar.title}</h3>
                      <p className="text-sm text-[#5C6B64] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            WHY WE'RE DIFFERENT
            ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 bg-white" aria-labelledby="different-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
              <SectionLabel>Why We're Different</SectionLabel>
              <h2
                id="different-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight leading-[1.15] mb-6"
              >
                Not an Agency. Not Freelancers.{' '}
                <span className="text-gradient">Transformation Partners.</span>
              </h2>
              <p className="text-lg text-[#5C6B64] leading-relaxed">
                The consulting landscape is crowded with agencies that sell hours and freelancers
                who lack depth. We occupy a different space entirely — one defined by strategic
                partnership, shared accountability, and relentless focus on measurable business
                outcomes. Here is what sets us apart.
              </p>
            </AnimatedSection>

            <StaggerContainer className="space-y-8 lg:space-y-10">
              {differentiators.map((diff, i) => {
                const Icon = diff.icon;
                return (
                  <StaggerItem key={diff.label}>
                    <div className="bg-[#F8F6F1] rounded-2xl p-6 sm:p-8 lg:p-10 group card-hover">
                      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 rounded-2xl bg-[#0D3B2E] flex items-center justify-center group-hover:bg-[#F5A623] transition-colors duration-300">
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-xs font-bold tracking-widest uppercase text-[#F5A623]">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="text-2xl font-bold text-[#0D3B2E]">{diff.label}</h3>
                          </div>
                          <p className="text-[#5C6B64] leading-relaxed">{diff.description}</p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            OUR VALUES
            ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 bg-[#F8F6F1]" aria-labelledby="values-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
              <SectionLabel>Our Values</SectionLabel>
              <h2
                id="values-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight leading-[1.15] mb-6"
              >
                The Principles That{' '}
                <span className="text-gradient">Drive Everything</span>
              </h2>
              <p className="text-lg text-[#5C6B64] leading-relaxed">
                Our values are not decorative statements on a wall. They are decision-making
                frameworks that guide every project we take on, every hire we make, and every
                recommendation we give. When faced with tough choices, these six principles show us
                the way. They are the reason our clients trust us, our team members stay with us,
                and our work speaks for itself.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {coreValues.map((value) => {
                const Icon = value.icon;
                return (
                  <StaggerItem key={value.title}>
                    <div className="bg-white rounded-2xl p-6 lg:p-8 h-full shadow-sm border border-[#DDD8CE] card-hover gradient-border group">
                      <div className="w-12 h-12 rounded-xl bg-[#0D3B2E]/[0.04] flex items-center justify-center mb-5 group-hover:bg-[#F5A623]/10 transition-colors duration-300">
                        <Icon className="w-6 h-6 text-[#F5A623]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0D3B2E] mb-3 group-hover:text-[#F5A623] transition-colors duration-300">
                        {value.title}
                      </h3>
                      <p className="text-sm text-[#5C6B64] leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            TEAM SECTION
            ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 bg-white" id="team" aria-labelledby="team-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
              <SectionLabel>Our Team</SectionLabel>
              <h2
                id="team-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight leading-[1.15] mb-6"
              >
                The People Behind{' '}
                <span className="text-gradient">Your Transformation</span>
              </h2>
              <p className="text-lg text-[#5C6B64] leading-relaxed">
                Transformation is a team sport, and ours is world-class. Every member of the Jabady
                Consulting team brings deep domain expertise, cross-functional collaboration skills,
                and an unwavering commitment to client outcomes. From AI research to cloud
                architecture, from process engineering to client success, our specialists work as a
                unified force to deliver results that exceed expectations.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {teamMembers.map((member) => (
                <StaggerItem key={member.name}>
                  <Link
                    href={`/team/${member.slug}`}
                    className="block bg-[#F8F6F1] rounded-2xl p-6 lg:p-8 h-full card-hover gradient-border group"
                  >
                    {/* Avatar placeholder */}
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-16 h-16 rounded-xl bg-[#0D3B2E] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F5A623] transition-colors duration-300">
                        <span className="text-xl font-bold text-white">
                          {member.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors duration-300 truncate">
                          {member.name}
                        </h3>
                        <p className="text-sm font-medium text-[#F5A623]">{member.role}</p>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-[#5C6B64] leading-relaxed mb-5">{member.bio}</p>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {member.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="inline-block px-2.5 py-1 text-xs font-medium bg-white rounded-md text-[#0D3B2E] border border-[#DDD8CE]"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>

                    {/* View profile */}
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5A623]">
                      View profile
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            STATS
            ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 lg:py-28 bg-[#0D3B2E] relative overflow-hidden" aria-labelledby="stats-heading">
          {/* Background effects */}
          <div className="absolute inset-0 grid-pattern opacity-40" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#F5A623]/5 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
              <SectionLabel>By the Numbers</SectionLabel>
              <h2
                id="stats-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15] mb-6"
              >
                Results That{' '}
                <span className="text-[#F5A623]">Speak for Themselves</span>
              </h2>
              <p className="text-lg text-white/50 leading-relaxed">
                Numbers do not lie. Our track record of delivering transformation is backed by
                hard data — businesses transformed, automations deployed, costs reduced, and
                projects delivered across the globe. These are not projections or estimates. They
                are verified outcomes from real engagements with real clients.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            PARTNERS & TECHNOLOGY
            ══════════════════════════════════════════════════════════════ */}
        <PartnersSection />

        {/* ══════════════════════════════════════════════════════════════
            CTA
            ══════════════════════════════════════════════════════════════ */}
        <ConversionCTA
          headline="Ready to Start Your Transformation?"
          subtext="Join 50+ businesses that have reduced costs by 65%, eliminated manual workflows, and unlocked sustainable growth with Jabady Consulting. Your free consultation is one click away."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'Explore Our Services', href: '/services' }}
          variant="navy"
        />
      </main>

      <Footer />
    </>
  );
}
