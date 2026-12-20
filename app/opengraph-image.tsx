import { ImageResponse } from 'next/og';
import wedding from '@/data/wedding.json';

export const runtime = 'edge';
export const alt = `${wedding.couple.groom} & ${wedding.couple.bride} — Wedding Invitation`;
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
          background: 'linear-gradient(135deg, #2D0B14 0%, #581223 50%, #2D0B14 100%)',
          color: '#FDF8EC',
          padding: '48px',
          position: 'relative',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '24px',
            border: '2px solid rgba(212, 175, 55, 0.55)',
            borderRadius: '20px',
            display: 'flex',
          }}
        />
        <div
          style={{
            fontSize: 22,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#E6C674',
            marginBottom: 20,
          }}
        >
          Shubh Vivah • Wedding Invitation
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            color: '#FFFDF7',
            marginBottom: 12,
          }}
        >
          {wedding.couple.groom} &amp; {wedding.couple.bride}
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#F3E3B8',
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
            background: 'rgba(212, 175, 55, 0.18)',
            border: '1px solid rgba(212, 175, 55, 0.6)',
            color: '#FFE7A3',
          }}
        >
          Tap to Open Digital Invite
        </div>
      </div>
    ),
    { ...size }
  );
}
