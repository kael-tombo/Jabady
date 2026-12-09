import { ImageResponse } from 'next/og';

/**
 * The square "V-node" mark from public/logo.svg, as JSX that next/og can render.
 * Keep the two in step: logo.svg is the browser favicon, this renders the PNG
 * icons that iOS and the web app manifest need.
 */
function BrandMarkSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" fill="#0B1F3B" />
      <path d="M10 10L20 30L30 10" stroke="#00B8FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="10" cy="10" r="2.5" fill="#00B8FF" />
      <circle cx="20" cy="30" r="2.5" fill="#00B8FF" />
      <circle cx="30" cy="10" r="2.5" fill="#00B8FF" />
      <line x1="10" y1="10" x2="15" y2="20" stroke="#00B8FF" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="30" y1="10" x2="25" y2="20" stroke="#00B8FF" strokeWidth="1" strokeOpacity="0.4" />
      <circle cx="15" cy="20" r="1.5" fill="#00B8FF" fillOpacity="0.5" />
      <circle cx="25" cy="20" r="1.5" fill="#00B8FF" fillOpacity="0.5" />
    </svg>
  );
}

/**
 * A full-bleed square PNG of the mark. Corners are left square because iOS and
 * Android apply their own rounding mask.
 */
export function brandMarkImage(size: number) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0B1F3B' }}>
        <BrandMarkSvg size={size} />
      </div>
    ),
    { width: size, height: size },
  );
}

