import wedding from '@/data/wedding.json';

interface CurtainCoverProps {
  open: boolean;
  onOpen: () => void;
}

export default function CurtainCover({ open, onOpen }: CurtainCoverProps) {
  return (
    <div className={`curtain ${open ? 'hidden' : ''}`}>
      <div className="curtain-frame">
        <div style={{ fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#E6C674' }}>
          Shubh Vivah
        </div>
        <h1 className="serif" style={{ fontSize: 44, marginTop: 10, color: '#FFFDF7', lineHeight: 1.1 }}>
          {wedding.couple.groom} &amp; {wedding.couple.bride}
        </h1>
        <p style={{ fontSize: 13, color: '#F3E3B8', marginTop: 10 }}>
          {wedding.couple.dateRange} &bull; {wedding.couple.city}
        </p>
        <p style={{ fontSize: 11.5, color: 'rgba(253,248,236,0.75)', marginTop: 12 }}>
          Includes Raag Yaman Wedding Music &bull; Best with Sound ON
        </p>
        <button type="button" className="open-btn" onClick={onOpen}>
          Open Invitation
        </button>
      </div>
    </div>
  );
}
