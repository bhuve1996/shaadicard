import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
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
          background: 'linear-gradient(135deg, #4A0E1B 0%, #28060E 100%)',
          border: '6px solid #D4AF37',
          borderRadius: '36px',
          color: '#F3E3B8',
          fontFamily: 'serif',
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 700 }}>B&amp;H</div>
      </div>
    ),
    { ...size }
  );
}
