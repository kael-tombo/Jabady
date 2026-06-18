'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Clock,
  User,
  Tag,
  Search,
  X,
  BookOpen,
  Sparkles,
  TrendingUp,
  Bot,
  Cpu,
  Workflow,
  Share2,
  BrainCircuit,
  Mail,
  ChevronRight,
} from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import PageHero from '@/components/jabady/PageHero';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
  SectionLabel,
} from '@/components/jabady/AnimatedSection';
import { blogPosts } from '@/data/content';

/* ------------------------------------------------------------------ */
/*  Category config                                                    */
/* ------------------------------------------------------------------ */

import type { LucideIcon } from 'lucide-react';

const categoryConfig: Record<string, { icon: LucideIcon; color: string; bg: string; text: string; border: string }> = {
  'AI & Automation': { icon: Bot, color: '#3B82F6', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  'Automation': { icon: Workflow, color: '#10B981', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  'Generative AI': { icon: Sparkles, color: '#8B5CF6', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  'Digital Transformation': { icon: TrendingUp, color: '#F59E0B', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  'Social Selling': { icon: Share2, color: '#EF4444', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  'Machine Learning': { icon: BrainCircuit, color: '#06B6D4', bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200' },
};

const allCategories = Object.keys(categoryConfig);

/* ------------------------------------------------------------------ */
/*  Gradient map for featured image placeholders                       */
/* ------------------------------------------------------------------ */

const categoryGradients: Record<string, string> = {
  'AI & Automation': 'from-blue-600 to-blue-400',
  'Automation': 'from-emerald-600 to-emerald-400',
  'Generative AI': 'from-purple-600 to-purple-400',
  'Digital Transformation': 'from-amber-600 to-amber-400',
  'Social Selling': 'from-red-600 to-red-400',
  'Machine Learning': 'from-cyan-600 to-cyan-400',
};

/* ------------------------------------------------------------------ */
/*  Blog Card                                                          */
/* ------------------------------------------------------------------ */

function BlogCard({ post }: { post: (typeof blogPosts)[0] }) {
  const config = categoryConfig[post.category] || categoryConfig['AI & Automation'];
  const CatIcon = config.icon;
  const gradient = categoryGradients[post.category] || 'from-[#0B1F3B] to-[#00B8FF]';

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <StaggerItem>
      <motion.div
        layout
        className="group bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden card-hover gradient-border h-full flex flex-col"
      >
        {/* Featured image placeholder */}
        <div className={`relative h-48 bg-gradient-to-br ${gradient} overflow-hidden`}>
          {/* Pattern overlay */}
          <div className="absolute inset-0 grid-pattern opacity-20" />
          {/* Floating icon decoration */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <CatIcon className="w-10 h-10 text-white" />
            </div>
          </div>
          {/* Category badge overlay */}
          <div className="absolute top-4 left-4">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm ${config.text}`}>
              <CatIcon className="w-3 h-3" />
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1">
          {/* Title */}
          <h3 className="text-lg font-bold text-[#0B1F3B] group-hover:text-[#00B8FF] transition-colors duration-300 mb-3 line-clamp-2">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-sm text-[#6B7280] leading-relaxed mb-4 flex-1 line-clamp-3">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#F5F7FA] text-[#0B1F3B] border border-[#E5E7EB]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Meta row */}
          <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-4 text-xs text-[#6B7280]">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Read More link */}
          <div className="mt-4">
            <Link
              href={`/blog/${post.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00B8FF] hover:text-[#0B1F3B] transition-colors group/link"
            >
              Read More
              <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

/* ------------------------------------------------------------------ */
/*  Sidebar                                                            */
/* ------------------------------------------------------------------ */

function Sidebar({ activeCategory, onCategoryClick }: { activeCategory: string | null; onCategoryClick: (cat: string | null) => void }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  // Count posts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    blogPosts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Popular tags across all posts
  const popularTags = useMemo(() => {
    const tagCounts: Record<string, number> = {};
    blogPosts.forEach((p) => p.tags.forEach((t) => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
    return Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([tag]) => tag);
  }, []);

  return (
    <aside className="space-y-8">
      {/* Popular Topics */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
        <h3 className="text-lg font-bold text-[#0B1F3B] mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#00B8FF]" />
          Popular Topics
        </h3>
        <div className="space-y-1.5">
          <button
            onClick={() => onCategoryClick(null)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              !activeCategory
                ? 'bg-[#0B1F3B] text-white'
                : 'text-[#6B7280] hover:bg-[#F5F7FA] hover:text-[#0B1F3B]'
            }`}
          >
            <span>All Posts</span>
            <span className={`text-xs ${!activeCategory ? 'text-white/70' : 'text-[#9CA3AF]'}`}>
              {blogPosts.length}
            </span>
          </button>
          {allCategories.map((cat) => {
            const config = categoryConfig[cat];
            const CatIcon = config.icon;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onCategoryClick(isActive ? null : cat)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? `${config.bg} ${config.text}`
                    : 'text-[#6B7280] hover:bg-[#F5F7FA] hover:text-[#0B1F3B]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <CatIcon className="w-4 h-4" />
                  {cat}
                </span>
                <span className={`text-xs ${isActive ? config.text : 'text-[#9CA3AF]'}`}>
                  {categoryCounts[cat] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Popular Tags */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
        <h3 className="text-lg font-bold text-[#0B1F3B] mb-4 flex items-center gap-2">
          <Tag className="w-5 h-5 text-[#00B8FF]" />
          Trending Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {popularTags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F5F7FA] text-[#0B1F3B] border border-[#E5E7EB] hover:border-[#00B8FF]/30 hover:text-[#00B8FF] transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Subscribe CTA */}
      <div className="bg-[#0B1F3B] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00B8FF]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#00B8FF]/10 mb-4">
            <Mail className="w-6 h-6 text-[#00B8FF]" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Subscribe to Our Blog</h3>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            Get the latest insights on AI, automation, and digital transformation delivered to your inbox every week.
          </p>

          {subscribed ? (
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
              <Sparkles className="w-4 h-4" />
              You&apos;re subscribed!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00B8FF]/30 focus:border-[#00B8FF] transition-all duration-300 text-sm"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#00B8FF] text-white font-semibold rounded-xl hover:bg-[#00B8FF]/90 transition-all duration-300 text-sm"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
        <h3 className="text-lg font-bold text-[#0B1F3B] mb-4">Quick Links</h3>
        <div className="space-y-2">
          {[
            { label: 'Our Services', href: '/services' },
            { label: 'Free Resources', href: '/resources' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'Book a Consultation', href: '/book-consultation' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-[#6B7280] hover:bg-[#F5F7FA] hover:text-[#0B1F3B] transition-all duration-200 group/link"
            >
              {link.label}
              <ChevronRight className="w-4 h-4 opacity-0 -ml-2 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all duration-200" />
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Mobile Category Filter                                             */
/* ------------------------------------------------------------------ */

function MobileCategoryFilter({
  activeCategory,
  onCategoryClick,
}: {
  activeCategory: string | null;
  onCategoryClick: (cat: string | null) => void;
}) {
  return (
    <div className="lg:hidden">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => onCategoryClick(null)}
          className={`flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
            !activeCategory
              ? 'bg-[#0B1F3B] text-white border-[#0B1F3B]'
              : 'bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#0B1F3B]/20'
          }`}
        >
          All
        </button>
        {allCategories.map((cat) => {
          const config = categoryConfig[cat];
          const CatIcon = config.icon;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategoryClick(isActive ? null : cat)}
              className={`flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                isActive
                  ? `${config.bg} ${config.text} ${config.border}`
                  : 'bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#0B1F3B]/20'
              }`}
            >
              <CatIcon className="w-3.5 h-3.5" />
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = !activeCategory || post.category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const clearFilters = () => {
    setActiveCategory(null);
    setSearchQuery('');
  };

  const hasFilters = activeCategory || searchQuery;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1" role="main">
        {/* Hero */}
        <PageHero
          label="Blog"
          title="Insights & **Expertise**"
          subtitle="Expert perspectives on AI, automation, and digital transformation — practical insights you can apply today to build a smarter, faster, more profitable business."
          description="Our team shares real-world experience from over 120 successful transformation projects. Every article is designed to give you actionable strategies, not just theory."
          primaryCta={{ label: 'Latest Articles', href: '#blog-grid' }}
          secondaryCta={{ label: 'Free Resources', href: '/resources' }}
        />

        {/* Breadcrumbs */}
        <div className="bg-[#F5F7FA] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }]} />
          </div>
        </div>

        {/* Blog Content */}
        <section id="blog-grid" className="py-16 bg-[#F5F7FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search bar */}
            <AnimatedSection variant="fadeUp" className="mb-8">
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles by title, content, or tag..."
                  aria-label="Search articles"
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] bg-white text-[#0B1F3B] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#00B8FF]/30 focus:border-[#00B8FF] transition-all duration-300"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#0B1F3B] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </AnimatedSection>

            {/* Mobile category filter */}
            <MobileCategoryFilter activeCategory={activeCategory} onCategoryClick={setActiveCategory} />

            {/* Results info */}
            <div className="flex items-center justify-between mt-6 mb-6">
              <p className="text-sm text-[#6B7280]">
                Showing{' '}
                <span className="font-semibold text-[#0B1F3B]">{filteredPosts.length}</span>{' '}
                of {blogPosts.length} articles
                {activeCategory && (
                  <span> in <span className="font-semibold text-[#0B1F3B]">{activeCategory}</span></span>
                )}
              </p>
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm font-semibold text-[#00B8FF] hover:text-[#0B1F3B] transition-colors"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Main layout: Grid + Sidebar */}
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Blog Grid */}
              <div className="flex-1 min-w-0">
                <AnimatePresence mode="wait">
                  {filteredPosts.length > 0 ? (
                    <StaggerContainer
                      key="grid"
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                      staggerDelay={0.08}
                    >
                      {filteredPosts.map((post) => (
                        <BlogCard key={post.id} post={post} />
                      ))}
                    </StaggerContainer>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="text-center py-16 bg-white rounded-2xl border border-[#E5E7EB]"
                    >
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#F5F7FA] mb-4">
                        <Search className="w-8 h-8 text-[#9CA3AF]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B1F3B] mb-2">No articles found</h3>
                      <p className="text-[#6B7280] mb-6 max-w-md mx-auto">
                        We couldn&apos;t find any articles matching your criteria. Try broadening your search or browsing a different category.
                      </p>
                      <button
                        onClick={clearFilters}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3B] text-white font-semibold rounded-xl hover:bg-[#0B1F3B]/90 transition-all duration-300"
                      >
                        Clear all filters
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sidebar — desktop only */}
              <div className="hidden lg:block w-80 flex-shrink-0">
                <div className="sticky top-28">
                  <Sidebar activeCategory={activeCategory} onCategoryClick={setActiveCategory} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Insights Section */}
        <AnimatedSection variant="fadeUp">
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <SectionLabel>From Our Experts</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3B] mt-4 mb-4">
                Deep-Dive Into What Matters
              </h2>
              <p className="text-[#6B7280] text-lg leading-relaxed max-w-2xl mx-auto mb-10">
                Our blog goes beyond surface-level tips. Each article draws from real client engagements, providing frameworks, benchmarks, and step-by-step instructions you can implement immediately. Whether you are exploring AI for the first time or optimizing an existing automation stack, our team shares the insights that drive real business outcomes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { icon: Bot, label: 'AI & Automation', count: '2 Articles', color: 'text-blue-500', bg: 'bg-blue-50' },
                  { icon: TrendingUp, label: 'Digital Transformation', count: '1 Article', color: 'text-amber-500', bg: 'bg-amber-50' },
                  { icon: BrainCircuit, label: 'Machine Learning', count: '1 Article', color: 'text-cyan-500', bg: 'bg-cyan-50' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-6 rounded-2xl border border-[#E5E7EB] bg-white hover:border-[#00B8FF]/30 hover:shadow-md transition-all duration-300"
                  >
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${item.bg} mb-4`}>
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <h3 className="text-base font-bold text-[#0B1F3B] mb-1">{item.label}</h3>
                    <p className="text-sm text-[#6B7280]">{item.count}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Conversion CTA */}
        <ConversionCTA
          headline="Ready to Put These Insights Into Action?"
          subtext="Our experts can help you implement the strategies and frameworks discussed in our articles. Get a free consultation and start your transformation journey today."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'Explore Resources', href: '/resources' }}
          variant="navy"
        />
      </main>
      <Footer />
    </div>
  );
}
