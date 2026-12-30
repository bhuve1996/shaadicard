'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const YOUTUBE_VIDEO_ID = '8mYeTuzBQr4';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  unMute: () => void;
  mute: () => void;
  setVolume: (vol: number) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          height: string;
          width: string;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function useWeddingAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<YTPlayer | null>(null);
  const isReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const hasSeekedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || playerRef.current || !window.YT?.Player) return;
      const host = document.getElementById('yt-bg-player');
      if (!host) return;

      // Create a fresh child container so React Strict Mode cleanup never loses #yt-bg-player
      host.innerHTML = '';
      const mountEl = document.createElement('div');
      host.appendChild(mountEl);

      isReadyRef.current = false;
      playerRef.current = new window.YT.Player(mountEl, {
        height: '200',
        width: '200',
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          start: 15,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            isReadyRef.current = true;
            e.target.setVolume(70);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              e.target.unMute();
              if (!hasSeekedRef.current) {
                hasSeekedRef.current = true;
                e.target.seekTo(15, true);
              }
              e.target.playVideo();
              setIsPlaying(true);
            }
          },
          onStateChange: (e) => {
            if (cancelled) return;
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (e.data === 1) {
              setIsPlaying(true);
              if (!hasSeekedRef.current) {
                hasSeekedRef.current = true;
                if (e.target.getCurrentTime() < 14) {
                  e.target.seekTo(15, true);
                }
              }
            } else if (e.data === 2 || e.data === 0) {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      isReadyRef.current = false;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {}
        playerRef.current = null;
      }
    };
  }, []);

  const startMusic = useCallback(() => {
    if (playerRef.current && isReadyRef.current) {
      try {
        playerRef.current.unMute();
        playerRef.current.setVolume(70);
        if (!hasSeekedRef.current) {
          hasSeekedRef.current = true;
          playerRef.current.seekTo(15, true);
        }
        playerRef.current.playVideo();
        setIsPlaying(true);
      } catch {
        pendingPlayRef.current = true;
      }
    } else {
      pendingPlayRef.current = true;
      setIsPlaying(true);
    }
  }, []);

  const stopMusic = useCallback(() => {
    pendingPlayRef.current = false;
    if (playerRef.current && isReadyRef.current) {
      try {
        playerRef.current.pauseVideo();
      } catch {}
    }
    setIsPlaying(false);
  }, []);

  const toggleMusic = useCallback(() => {
    if (isPlaying || pendingPlayRef.current) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [isPlaying, startMusic, stopMusic]);

  return { isPlaying, startMusic, stopMusic, toggleMusic };
}
