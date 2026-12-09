import { ImageResponse } from 'next/og';
import { site } from '@/config/site';
import { FOSSA_MARK_RATIO, fossaMarkDataUrl } from '@/lib/og-brand';

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const mark = await fossaMarkDataUrl();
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
          JABADY
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2 }}>
            Engineering the Intelligent Future.
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: 'rgba(255,255,255,0.7)', maxWidth: 940, lineHeight: 1.35 }}>
            {site.valueProposition}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 20, color: 'rgba(255,255,255,0.5)', letterSpacing: 3 }}>
          ENTERPRISE AI · DATA INTELLIGENCE · INDUSTRIAL INTELLIGENCE · TECHNOLOGY ENGINEERING
        </div>
      </div>
    ),
    { ...size },
  );
}
