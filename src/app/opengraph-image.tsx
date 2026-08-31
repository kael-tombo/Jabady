import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Jabady Consulting — AI, Automation & Digital Transformation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0A0A0F 0%, #13131A 60%, #0A0A0F 100%)',
          padding: '80px',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: '#06B6D4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 700,
              color: '#0A0A0F',
            }}
          >
            J
          </div>
          <div style={{ fontSize: 24, fontWeight: 500, opacity: 0.7, letterSpacing: 0.5 }}>
            Jabady Consulting
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1 }}>
            Build Smarter.{' '}
            <span style={{ color: '#06B6D4' }}>Grow Faster.</span>
          </div>
          <div style={{ fontSize: 30, opacity: 0.85, lineHeight: 1.4, maxWidth: 900 }}>
            AI · Automation · Digital Transformation consulting for ambitious businesses.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 32,
            fontSize: 22,
            opacity: 0.7,
          }}
        >
          <span>40-70% cost reduction</span>
          <span>·</span>
          <span>3-5x productivity</span>
          <span>·</span>
          <span>120+ projects delivered</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
