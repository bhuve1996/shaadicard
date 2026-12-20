import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#4A0E1B',
          border: '2px solid #D4AF37',
          borderRadius: '8px',
          color: '#F3E3B8',
          fontSize: 13,
          fontWeight: 700,
          fontFamily: 'serif',
        }}
      >
        BH
      </div>
    ),
    { ...size }
  );
}
