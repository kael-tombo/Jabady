import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts, blogAuthors } from '@/data/content';
import { ArrowLeft, Calendar, Clock, ChevronRight, Tag, Edit3 } from 'lucide-react';
import ShareButtons from '@/components/jabady/ShareButtons';
import ReadingProgress from '@/components/jabady/ReadingProgress';
import ArticleFeedback from '@/components/jabady/ArticleFeedback';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.id }));
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);
  if (!post) return {};

  const url = `https://jabady.com/blog/${post.id}`;
  const author = blogAuthors.find((a) => a.slug === post.authorSlug);

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.id}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url,
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
    other: author?.linkedin ? { 'article:author': author.linkedin } : undefined,
  };
}

type BlogSection = {
  type: 'heading' | 'paragraph' | 'list' | 'quote' | 'callout';
  text?: string;
  items?: string[];
  variant?: 'info' | 'warning' | 'success';
};

function renderSection(section: BlogSection, idx: number) {
  switch (section.type) {
    case 'heading':
      return (
        <h2
          key={idx}
          className="text-2xl sm:text-3xl font-bold text-[#0D3B2E] mt-12 mb-4 tracking-tight scroll-mt-24"
        >
          {section.text}
        </h2>
      );
    case 'paragraph':
      return (
        <p key={idx} className="text-base sm:text-lg text-[#5C6B64] leading-relaxed mb-6">
          {section.text}
        </p>
      );
    case 'list':
      return (
        <ul key={idx} className="space-y-3 mb-6 ml-1">
          {section.items?.map((item, i) => (
            <li key={i} className="flex gap-3 text-base text-[#5C6B64] leading-relaxed">
              <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'callout': {
      const variants = {
        info: 'bg-[#F5A623]/5 border-[#F5A623]/30 text-[#0D3B2E]',
        warning: 'bg-[#F5A623]/10 border-[#F5A623]/40 text-[#0D3B2E]',
        success: 'bg-[#0D3B2E]/5 border-[#0D3B2E]/20 text-[#0D3B2E]',
      };
      const cls = variants[section.variant || 'info'];
      return (
        <aside
          key={idx}
          className={`my-8 p-5 rounded-xl border-l-4 ${cls} text-sm leading-relaxed`}
        >
          {section.text}
        </aside>
      );
    }
    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);
  if (!post) notFound();

  const author = blogAuthors.find((a) => a.slug === post.authorSlug);
  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // JSON-LD Article schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: {
      '@type': 'Person',
      name: post.author,
      ...(author?.linkedin ? { url: author.linkedin } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: 'Jabady Consulting',
      logo: { '@type': 'ImageObject', url: 'https://jabady.com/logo.svg' },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://jabady.com/blog/${post.id}`,
    },
    keywords: post.tags.join(', '),
    articleSection: post.category,
  };

  return (
    <>
    <ReadingProgress />
    <article className="pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <nav aria-label="Breadcrumb" className="text-sm text-[#5C6B64] flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-[#0D3B2E]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/blog" className="hover:text-[#0D3B2E]">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0D3B2E] font-medium truncate">{post.category}</span>
        </nav>
      </div>

      {/* Header */}
      <header className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D3B2E]/5 text-[#0D3B2E] text-xs font-semibold mb-6 border border-[#0D3B2E]/10">
          {post.category}
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-[#0D3B2E] tracking-tight leading-[1.1] mb-6">
          {post.title}
        </h1>

        <p className="text-xl text-[#5C6B64] leading-relaxed mb-8">
          {post.excerpt}
        </p>

        {/* Author + meta */}
        <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-[#DDD8CE]">
          {author && (
            <Link
              href={`/team/${author.slug}`}
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0D3B2E] to-[#1a5240] flex items-center justify-center text-white font-bold text-sm">
                {author.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </div>
              <div>
                <p className="font-semibold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors">
                  {author.name}
                </p>
                <p className="text-xs text-[#5C6B64]">{author.role}</p>
              </div>
            </Link>
          )}
          <div className="flex items-center gap-4 text-sm text-[#5C6B64] ml-auto">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-[#9CA3AF]">
              <Edit3 className="w-3.5 h-3.5" />
              Updated {formattedDate}
            </span>
          </div>
        </div>
      </header>

      {/* Hero image */}
      {post.image && (
        <figure className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <Image
            src={post.image}
            alt={post.title}
            width={1200}
            height={630}
            priority
            className="w-full h-auto rounded-2xl border border-[#DDD8CE] shadow-sm"
          />
        </figure>
      )}

      {/* Body */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {post.body?.map((section, idx) => renderSection(section, idx))}

        {/* Tags + Share */}
        <div className="mt-12 pt-8 border-t border-[#DDD8CE]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Tags */}
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-4 h-4 text-[#9CA3AF]" />
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href="/blog"
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#F8F6F1] text-[#0D3B2E] border border-[#DDD8CE] hover:border-[#F5A623]/30 hover:text-[#F5A623] transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>

            {/* Share buttons */}
            <ShareButtons url={`https://jabady.com/blog/${post.id}`} title={post.title} />
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-[#0D3B2E] to-[#1a5240] text-white">
          <h2 className="text-2xl font-bold mb-3">Ready to put this into action?</h2>
          <p className="text-white/70 mb-6 leading-relaxed">
            Get a free consultation with our team. We will analyze your operations, identify
            automation opportunities, and design a transformation roadmap tailored to your
            business.
          </p>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5A623] text-white font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-all"
          >
            Book Free Consultation
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Article feedback */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <ArticleFeedback articleId={post.id} />
      </div>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0D3B2E] mb-8">Related articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.id}
                href={`/blog/${rp.id}`}
                className="group bg-white rounded-2xl border border-[#DDD8CE] p-6 hover:border-[#F5A623]/40 hover:shadow-md transition-all"
              >
                <span className="inline-block text-xs font-semibold text-[#F5A623] mb-2">
                  {rp.category}
                </span>
                <h3 className="font-bold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors mb-3 line-clamp-2">
                  {rp.title}
                </h3>
                <p className="text-sm text-[#5C6B64] line-clamp-2">{rp.excerpt}</p>
                <div className="flex items-center gap-1.5 mt-4 text-xs text-[#5C6B64]">
                  <Clock className="w-3 h-3" />
                  {rp.readTime}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back to blog */}
      <div className="mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3B2E] hover:text-[#F5A623] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All articles
        </Link>
      </div>
    </article>
    </>
  );
}
