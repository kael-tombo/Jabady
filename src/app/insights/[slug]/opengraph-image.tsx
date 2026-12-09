import { ImageResponse } from 'next/og';
import { articles, getArticle } from '@/content/insights';
import { site } from '@/config/site';
import { FOSSA_MARK_RATIO, fossaMarkDataUrl } from '@/lib/og-brand';
import { formatDate } from '@/lib/utils';

export const alt = `${site.name} Insights article`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

/** Share card for an article: its title, category and date on the site's grid background. */
export default async function ArticleOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  const mark = await fossaMarkDataUrl();
  const title = a?.title ?? `${site.name} Insights`;
  // Long titles step down a size so they stay within three lines.
  const titleSize = title.length > 60 ? 60 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          background: '#0a1628', padding: '72px 80px', color: 'white', fontFamily: 'sans-serif',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, letterSpacing: 8, fontWeight: 600 }}>
          <img src={mark} width={Math.round(56 * FOSSA_MARK_RATIO)} height={56} alt="" />
          {site.name}
          <div style={{ display: 'flex', marginLeft: 12, fontSize: 22, letterSpacing: 4, color: 'rgba(255,255,255,0.5)' }}>INSIGHTS</div>
        </div>
        <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 600, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1040 }}>
          {title}
        </div>
        <div style={{ display: 'flex', gap: 28, fontSize: 22, letterSpacing: 3, color: 'rgba(255,255,255,0.55)' }}>
          {a && <div style={{ display: 'flex', color: '#38c6e6' }}>{a.category.toUpperCase()}</div>}
          {a && <div style={{ display: 'flex' }}>{formatDate(a.date).toUpperCase()} · {a.readingMinutes} MIN READ</div>}
        </div>
      </div>
    ),
    { ...size },
  );
}
