import { ImageResponse } from 'next/og';
import wedding from '@/data/wedding.json';

export const runtime = 'edge';
export const alt = `${wedding.couple.groomFull} & ${wedding.couple.brideFull} — Wedding Invitation`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #EDE4F5 0%, #D8C7E5 55%, #C9B2DC 100%)',
          color: '#3A2447',
          padding: '48px',
          position: 'relative',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '24px',
            border: '2px solid rgba(212, 175, 55, 0.75)',
            borderRadius: '20px',
            display: 'flex',
          }}
        />
        <div
          style={{
            fontSize: 22,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#B08D4A',
            marginBottom: 16,
          }}
        >
          H &amp; B • Shubh Vivah
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: '#3A2447',
            marginBottom: 12,
          }}
        >
          {wedding.couple.groomFull} &amp; {wedding.couple.brideFull}
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#4B365F',
            marginBottom: 28,
          }}
        >
          {wedding.couple.dateRange} • {wedding.couple.city}
        </div>
        <div
          style={{
            fontSize: 20,
            padding: '10px 28px',
            borderRadius: '999px',
            background: '#3A2447',
            border: '1px solid #D4AF37',
            color: '#FAF6F0',
          }}
        >
          Tap to Open Digital Invite
        </div>
      </div>
    ),
    { ...size }
  );
}
