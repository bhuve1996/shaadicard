import { COPY, Lang } from '@/lib/i18n';

interface FloatingBarProps {
  lang: Lang;
  onToggleLang: () => void;
  viewMode: 'interactive' | 'classic';
  onToggleView: () => void;
  isPlaying: boolean;
  onToggleMusic: () => void;
  whatsappUrl: string;
}

export default function FloatingBar({
  lang,
  onToggleLang,
  viewMode,
  onToggleView,
  isPlaying,
  onToggleMusic,
  whatsappUrl,
}: FloatingBarProps) {
  const t = COPY[lang].floating;

  return (
    <header className="top-dock no-print" aria-label="Controls">
      <div className={`top-dock-inner ${viewMode === 'classic' ? 'is-classic' : ''}`}>
        <div className="top-dock-left">
          <span className="dock-monogram">H&amp;B</span>
          <button
            type="button"
            className="dock-pill"
            style={{ minWidth: 68, justifyContent: 'center' }}
            onClick={onToggleLang}
            title="Switch Language"
          >
            {lang === 'en' ? 'EN → हिं' : 'हिं → EN'}
          </button>
        </div>

        <div className="top-dock-right">
          <button type="button" className="dock-pill" onClick={onToggleView}>
            {viewMode === 'classic' ? t.modern : t.classic}
          </button>
          <button
            type="button"
            className={`dock-pill ${isPlaying ? 'is-playing' : ''}`}
            onClick={onToggleMusic}
            aria-pressed={isPlaying}
          >
            {isPlaying ? `♪ ${t.soundOn}` : `🔇 ${t.soundOff}`}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dock-pill is-whatsapp"
          >
            {t.whatsapp}
          </a>
        </div>
      </div>
    </header>
  );
}
