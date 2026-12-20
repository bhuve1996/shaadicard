'use client';

import { useEffect, useRef, useState } from 'react';

const YOUTUBE_VIDEO_ID = '8mYeTuzBQr4';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          height: string;
          width: string;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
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
  const pendingPlayRef = useRef(false);

  useEffect(() => {
    const initPlayer = () => {
      if (playerRef.current || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player('yt-bg-player', {
        height: '1',
        width: '1',
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          start: 15,
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(70);
            e.target.seekTo(15, true);
            if (pendingPlayRef.current) {
              e.target.unMute();
              e.target.playVideo();
              setIsPlaying(true);
              pendingPlayRef.current = false;
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
    }

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {}
        playerRef.current = null;
      }
    };
  }, []);

  const startMusic = () => {
    if (playerRef.current) {
      playerRef.current.unMute();
      playerRef.current.playVideo();
      setIsPlaying(true);
    } else {
      pendingPlayRef.current = true;
      setIsPlaying(true);
    }
  };

  const stopMusic = () => {
    pendingPlayRef.current = false;
    if (playerRef.current) {
      playerRef.current.pauseVideo();
    }
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) stopMusic();
    else startMusic();
  };

  return { isPlaying, startMusic, toggleMusic };
}
