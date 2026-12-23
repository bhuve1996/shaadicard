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
          background: '#3A2447',
          border: '2px solid #D4AF37',
          borderRadius: '8px',
          color: '#E6C98A',
          fontSize: 13,
          fontWeight: 700,
          fontFamily: 'serif',
        }}
      >
        HB
      </div>
    ),
    { ...size }
  );
}
