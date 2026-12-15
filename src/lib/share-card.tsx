import { ImageResponse } from 'next/og';
import { OG, OG_BACKGROUND, ogLogo, ogFonts } from '@/lib/og-brand';

export const SHARE_CARD_SIZE = { width: 1200, height: 630 };

/**
 * Open Graph card for an individual page: brand and section label at the top,
 * the page title (and optional subtitle) in the middle, and a short accent +
 * detail line at the bottom.
 * Used by articles, capabilities and solutions so shared links look consistent.
 */
export async function shareCard({ section, title, subtitle, accent, detail }: {
  /** Short label beside the brand, e.g. "Insights". */
  section: string;
  title: string;
  /** One or two sentences under the title, in sentence case. */
  subtitle?: string;
  /** Cyan text at the start of the bottom line, e.g. a category. */
  accent?: string;
  /** Muted text after it, e.g. date and reading time. */
  detail?: string;
}) {
  const [logo, fonts] = await Promise.all([ogLogo(), ogFonts()]);
  // Long titles step down a size so they stay within three lines.
  const titleSize = title.length > 60 || subtitle ? 60 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          backgroundColor: OG.ink, backgroundImage: OG_BACKGROUND, padding: '72px 80px', color: 'white', fontFamily: 'Inter',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginLeft: -12 }}>
          <img {...logo} alt="" />
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 3, color: OG.muted }}>{section.toUpperCase()}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: titleSize, fontWeight: 600, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1040 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ display: 'flex', fontSize: 30, lineHeight: 1.35, color: 'rgba(255,255,255,0.7)', maxWidth: 960 }}>{subtitle}</div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 28, fontSize: 22, letterSpacing: 2, color: OG.muted }}>
          {accent && <div style={{ display: 'flex', color: OG.accent }}>{accent.toUpperCase()}</div>}
          {detail && <div style={{ display: 'flex' }}>{detail.toUpperCase()}</div>}
        </div>
      </div>
    ),
    { ...SHARE_CARD_SIZE, fonts },
  );
}
