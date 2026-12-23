'use client';

import { useEffect, useRef, useState } from 'react';

interface CurtainCoverProps {
  open: boolean;
  isPlaying: boolean;
  onOpen: () => void;
  onEnableSound: () => void;
}

export default function CurtainCover({
  open,
  isPlaying,
  onOpen,
  onEnableSound,
}: CurtainCoverProps) {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [showEnterBtn, setShowEnterBtn] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Restart video from 0 whenever the cover is re-opened (e.g., Replay Intro)
  useEffect(() => {
    if (!open && videoRef.current) {
      setShowEnterBtn(false);
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [open]);

  // Fallback timer in case video autoplay is paused by low-power mode
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => setShowEnterBtn(true), 6500);
    return () => clearTimeout(t);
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
          Open Invitation &rarr;
        </button>

        <div className="video-secondary-row">
          <button
            type="button"
            className="video-chip"
            onClick={onEnableSound}
          >
            {isPlaying ? '♪ Music: ON' : '♪ Tap for Music'}
          </button>
          <button
            type="button"
            className="video-chip"
            onClick={() => {
              onEnableSound();
              onOpen();
            }}
          >
            Skip Intro &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
