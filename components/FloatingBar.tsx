interface FloatingBarProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  whatsappUrl: string;
}

export default function FloatingBar({ isPlaying, onToggleMusic, whatsappUrl }: FloatingBarProps) {
  return (
    <div className="floating-bar">
      <button type="button" className="pill-btn" onClick={onToggleMusic}>
        {isPlaying ? 'Sound: ON' : 'Sound: OFF'}
      </button>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="pill-btn whatsapp">
        Share on WhatsApp
      </a>
    </div>
  );
}
