import { ImageResponse } from 'next/og';
import { site } from '@/config/site';
import { OG, OG_BACKGROUND, ogLogo, ogFonts } from '@/lib/og-brand';

export const alt = `${site.brandName} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const [logo, fonts] = await Promise.all([ogLogo(), ogFonts()]);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          backgroundColor: OG.ink, backgroundImage: OG_BACKGROUND, padding: '72px 80px', color: 'white', fontFamily: 'Inter',
        }}
      >
        <div style={{ display: 'flex', marginLeft: -12 }}>
          <img {...logo} alt="" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2 }}>
            {site.tagline}
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: 'rgba(255,255,255,0.7)', maxWidth: 940, lineHeight: 1.35 }}>
            {site.valueProposition}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 18, color: OG.muted, letterSpacing: 1 }}>
          ENTERPRISE AI · DATA INTELLIGENCE · INDUSTRIAL INTELLIGENCE · TECHNOLOGY ENGINEERING
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
