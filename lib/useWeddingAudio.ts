'use client';

import { useRef, useState } from 'react';

const YAMAN_SCALE: Record<string, number> = {
  N3: 246.94,
  S4: 261.63,
  R4: 293.66,
  G4: 329.63,
  M4: 369.99,
  P4: 392.0,
  D4: 440.0,
  N4: 493.88,
  S5: 523.25,
};

const MELODY_PHRASE = [
  { n: 'N3', d: 0.8 }, { n: 'R4', d: 0.8 }, { n: 'G4', d: 1.2 }, { n: 'M4', d: 0.8 },
  { n: 'P4', d: 1.4 }, { n: 'G4', d: 0.8 }, { n: 'R4', d: 0.8 }, { n: 'S4', d: 1.6 },
  { n: 'P4', d: 0.8 }, { n: 'D4', d: 0.8 }, { n: 'N4', d: 1.0 }, { n: 'S5', d: 1.6 },
  { n: 'N4', d: 0.8 }, { n: 'D4', d: 0.8 }, { n: 'P4', d: 1.2 }, { n: 'M4', d: 0.8 },
  { n: 'G4', d: 1.0 }, { n: 'R4', d: 0.8 }, { n: 'S4', d: 2.0 },
];

export function useWeddingAudio() {
  const [isPlaying, setIsPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const reverbRef = useRef<DelayNode | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const droneRef = useRef<OscillatorNode[]>([]);
  const playingRef = useRef(false);
  const stepRef = useRef(0);

  const ensureAudio = () => {
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      const ctx = new Ctx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.32, ctx.currentTime);
      master.connect(ctx.destination);

      const delay = ctx.createDelay();
      delay.delayTime.setValueAtTime(0.32, ctx.currentTime);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.28, ctx.currentTime);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, ctx.currentTime);
      delay.connect(filter);
      filter.connect(feedback);
      feedback.connect(delay);

      const wet = ctx.createGain();
      wet.gain.setValueAtTime(0.35, ctx.currentTime);
      delay.connect(wet);
      wet.connect(master);

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
      reverbRef.current = delay;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const scheduleNote = () => {
    if (!playingRef.current || !audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;
    const item = MELODY_PHRASE[stepRef.current % MELODY_PHRASE.length];
    stepRef.current += 1;

    const now = ctx.currentTime;
    const freq = YAMAN_SCALE[item.n];
    const dur = item.d * 0.65;

    const oscMain = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const harmGain = ctx.createGain();

    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(freq, now);
    oscHarm.type = 'triangle';
    oscHarm.frequency.setValueAtTime(freq * 2, now);
    vib.frequency.setValueAtTime(4.8, now);
    vibGain.gain.setValueAtTime(2.5, now);
    vib.connect(vibGain);
    vibGain.connect(oscMain.frequency);

    harmGain.gain.setValueAtTime(0.12, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.38, now + 0.09);
    noteGain.gain.exponentialRampToValueAtTime(0.14, now + dur * 0.65);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.45);

    oscMain.connect(filter);
    oscHarm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(masterGainRef.current);
    if (reverbRef.current) noteGain.connect(reverbRef.current);

    oscMain.start(now);
    oscHarm.start(now);
    vib.start(now);
    oscMain.stop(now + dur + 0.5);
    oscHarm.stop(now + dur + 0.5);
    vib.stop(now + dur + 0.5);

    timerRef.current = setTimeout(scheduleNote, dur * 1000);
  };

  const startMusic = () => {
    const ctx = ensureAudio();
    if (!ctx || playingRef.current) return;
    playingRef.current = true;
    setIsPlaying(true);

    const d1 = ctx.createOscillator();
    const d2 = ctx.createOscillator();
    const dGain = ctx.createGain();
    const dFilter = ctx.createBiquadFilter();
    d1.type = 'triangle';
    d2.type = 'sine';
    d1.frequency.setValueAtTime(130.81, ctx.currentTime);
    d2.frequency.setValueAtTime(196.0, ctx.currentTime);
    dGain.gain.setValueAtTime(0.12, ctx.currentTime);
    dFilter.type = 'lowpass';
    dFilter.frequency.setValueAtTime(420, ctx.currentTime);
    d1.connect(dFilter);
    d2.connect(dFilter);
    dFilter.connect(dGain);
    dGain.connect(masterGainRef.current!);
    d1.start();
    d2.start();
    droneRef.current = [d1, d2];

    scheduleNote();
  };

  const stopMusic = () => {
    playingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    droneRef.current.forEach((n) => {
      try {
        n.stop();
      } catch {}
    });
    droneRef.current = [];
  };

  const toggleMusic = () => {
    if (playingRef.current) stopMusic();
    else startMusic();
  };

  return { isPlaying, startMusic, toggleMusic };
}
