import { ImageResponse } from 'next/og';
import { blogPosts } from '@/data/content';

export const alt = 'Jabady Consulting Blog Article';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.id }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostOGImage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            background: 'linear-gradient(135deg, #0D3B2E 0%, #1a5240 100%)',
            padding: '80px',
            color: 'white',
            fontFamily: 'sans-serif',
          }}
        >
          <div style={{ fontSize: 24, opacity: 0.6, marginBottom: 16, display: 'flex' }}>Jabady Consulting</div>
          <div style={{ fontSize: 48, fontWeight: 700, display: 'flex' }}>Blog Article</div>
        </div>
      ),
      { ...size }
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0D3B2E 0%, #1a5240 60%, #0D3B2E 100%)',
          padding: '80px',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top: brand + category */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 24, opacity: 0.7, letterSpacing: 2, textTransform: 'uppercase', display: 'flex' }}>
            Jabady Consulting
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: '#F5A623',
              background: 'rgba(245, 166, 35, 0.1)',
              padding: '8px 20px',
              borderRadius: 20,
              display: 'flex',
            }}
          >
            {post.category}
          </div>
        </div>

        {/* Middle: title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.1, maxWidth: 900, display: 'flex' }}>
            {post.title}
          </div>
          <div style={{ fontSize: 24, opacity: 0.6, maxWidth: 800, display: 'flex' }}>
            {post.excerpt.slice(0, 120)}...
          </div>
        </div>

        {/* Bottom: author + date + read time */}
        <div style={{ display: 'flex', gap: 32, fontSize: 22, opacity: 0.7 }}>
          <div style={{ display: 'flex' }}>By {post.author}</div>
          <div style={{ display: 'flex' }}>{formattedDate}</div>
          <div style={{ display: 'flex' }}>{post.readTime} read</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
