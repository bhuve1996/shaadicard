'use client';

import { useEffect, useRef, useState } from 'react';
import { COPY, Lang } from '@/lib/i18n';

interface CurtainCoverProps {
  lang: Lang;
  open: boolean;
  isPlaying: boolean;
  onOpen: () => void;
  onOpenClassic: () => void;
  onEnableSound: () => void;
}

export default function CurtainCover({
  lang,
  open,
  isPlaying,
  onOpen,
  onOpenClassic,
  onEnableSound,
}: CurtainCoverProps) {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [showEnterBtn, setShowEnterBtn] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const t = COPY[lang].video;

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (!open && videoRef.current) {
      setShowEnterBtn(false);
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [open]);

  useEffect(() => {
    if (open) return;
    const timer = setTimeout(() => setShowEnterBtn(true), 6500);
    return () => clearTimeout(timer);
  }, [open]);

  const videoSrc =
    isMobile === null
      ? undefined
      : isMobile
      ? '/videos/intro-mobile.mp4'
      : '/videos/intro-desktop.mp4';

  return (
    <div className={`video-intro-overlay ${open ? 'hidden' : ''}`} aria-hidden={open}>
      {videoSrc && (
        <video
          ref={videoRef}
          key={videoSrc}
          className="video-intro-media"
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={(e) => {
            if (e.currentTarget.currentTime >= 6.4 && !showEnterBtn) {
              setShowEnterBtn(true);
            }
          }}
          onEnded={() => {
            onOpen();
          }}
        />
      )}

      <div className="video-intro-vignette" />

      <div className="video-intro-controls">
        <button
          type="button"
          className={`video-enter-btn ${showEnterBtn ? 'visible' : ''}`}
          onClick={() => {
            onEnableSound();
            onOpen();
          }}
        >
          {t.open}
        </button>

        <div className="video-secondary-row">
          <button type="button" className="video-chip" onClick={onEnableSound}>
            {isPlaying ? t.musicOn : t.musicTap}
          </button>
          <button
            type="button"
            className="video-chip"
            onClick={() => {
              onEnableSound();
              onOpen();
            }}
          >
            {t.skip}
          </button>
          <button type="button" className="video-chip" onClick={onOpenClassic}>
            {t.classic}
          </button>
        </div>
      </div>
    </div>
  );
}
