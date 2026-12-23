import wedding from '@/data/wedding.json';

interface CurtainCoverProps {
  open: boolean;
  onOpen: () => void;
}

export default function CurtainCover({ open, onOpen }: CurtainCoverProps) {
  return (
    <div className={`curtain ${open ? 'hidden' : ''}`}>
      <div className="curtain-frame">
        <svg className="curtain-mandala" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="32" fill="none" stroke="#F3E3B8" strokeWidth="1.2" />
          <path
            d="M50 8 L56 36 L84 26 L62 46 L92 50 L62 54 L84 74 L56 64 L50 92 L44 64 L16 74 L38 54 L8 50 L38 46 L16 26 L44 36 Z"
            fill="rgba(212, 175, 55, 0.25)"
            stroke="#D4AF37"
            strokeWidth="1.4"
          />
          <circle cx="50" cy="50" r="7" fill="#D4AF37" />
        </svg>

        <div style={{ fontSize: 13, fontWeight: 600, color: '#E6C674', marginBottom: 6 }}>
          {wedding.couple.invocation}
        </div>
        <div style={{ fontSize: 10.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#F3E3B8' }}>
          Shubh Vivah
        </div>
        <h1 className="serif" style={{ fontSize: 44, marginTop: 8, color: '#FFFDF7', lineHeight: 1.1 }}>
          {wedding.couple.groom} &amp; {wedding.couple.bride}
        </h1>
        <p style={{ fontSize: 13, color: '#F3E3B8', marginTop: 8 }}>
          {wedding.couple.dateRange} &bull; {wedding.couple.city}
        </p>
        <p style={{ fontSize: 11.5, color: 'rgba(253,248,236,0.75)', marginTop: 12 }}>
          Includes Wedding Music &bull; Best with Sound ON
        </p>
        <button type="button" className="open-btn" onClick={onOpen}>
          Tap to Open the Book 📖
        </button>
      </div>
    </div>
  );
}
