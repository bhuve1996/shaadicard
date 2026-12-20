'use client';

import { useEffect, useRef, useState } from 'react';
import wedding from '@/data/wedding.json';

type WeddingEvent = (typeof wedding.days)[number]['events'][number];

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

export default function WeddingInvite() {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const reverbRef = useRef<DelayNode | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const droneRef = useRef<OscillatorNode[]>([]);
  const playingRef = useRef(false);
  const stepRef = useRef(0);

  useEffect(() => {
    const target = new Date(wedding.couple.weddingDateISO).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const ensureAudio = () => {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
      try { n.stop(); } catch {}
    });
    droneRef.current = [];
  };

  const toggleMusic = () => {
    if (playingRef.current) stopMusic();
    else startMusic();
  };

  const downloadICS = (ev: WeddingEvent) => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ShaadiCard//Wedding Invite//EN',
      'BEGIN:VEVENT',
      `DTSTART:${ev.icsStart}`,
      `DTEND:${ev.icsEnd}`,
      `SUMMARY:${ev.icsSummary}`,
      `LOCATION:${ev.venue}, ${ev.address}`,
      `DESCRIPTION:${ev.note} | Dress Code: ${ev.dressCode.join(', ')}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ev.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${wedding.share.whatsappText} ${wedding.share.url}`
  )}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <>
      <div className={`curtain ${curtainOpen ? 'hidden' : ''}`}>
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
          <button
            type="button"
            className="open-btn"
            onClick={() => {
              setCurtainOpen(true);
              startMusic();
            }}
          >
            Open Invitation
          </button>
        </div>
      </div>

      <div className="floating-bar">
        <button type="button" className="pill-btn" onClick={toggleMusic}>
          {isPlaying ? 'Sound: ON' : 'Sound: OFF'}
        </button>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="pill-btn whatsapp">
          Share on WhatsApp
        </a>
      </div>

      <main className="shell">
        <nav className="tabs" role="tablist" aria-label="Wedding Schedule">
          <button
            type="button"
            className={`tab-btn ${activeTab === 0 ? 'active' : ''}`}
            onClick={() => setActiveTab(0)}
          >
            Cover
          </button>
          {wedding.days.map((day, idx) => (
            <button
              key={day.id}
              type="button"
              className={`tab-btn ${activeTab === idx + 1 ? 'active' : ''}`}
              onClick={() => setActiveTab(idx + 1)}
            >
              {day.tabLabel}
            </button>
          ))}
        </nav>

        {activeTab === 0 && (
          <section className="heritage-card" style={{ textAlign: 'center' }}>
            <span className="day-pill">{wedding.couple.tagline}</span>
            <h1 className="serif" style={{ fontSize: 42, marginTop: 14, color: '#4A0E1B', lineHeight: 1.1 }}>
              {wedding.couple.groom} &amp; {wedding.couple.bride}
            </h1>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#7C2D12', marginTop: 6 }}>
              {wedding.couple.dateRange} &bull; {wedding.couple.city}
            </p>
            <p style={{ fontSize: 13, color: '#4B5563', marginTop: 14, lineHeight: 1.6 }}>
              {wedding.couple.blessing}
            </p>

            <div className="countdown-grid">
              {[
                { label: 'Days', val: countdown.days },
                { label: 'Hours', val: countdown.hours },
                { label: 'Mins', val: countdown.mins },
                { label: 'Secs', val: countdown.secs },
              ].map((c) => (
                <div key={c.label} className="countdown-box">
                  <div className="countdown-num">{String(c.val).padStart(2, '0')}</div>
                  <div className="countdown-label">{c.label}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn-block"
              style={{ width: '100%', background: '#4A0E1B', color: '#FDF8EC', padding: '12px' }}
              onClick={() => setActiveTab(1)}
            >
              View Wedding Itinerary &rarr;
            </button>

            <div className="share-footer">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-block"
                style={{ flex: 1, background: '#15803D', color: '#fff' }}
              >
                WhatsApp Share
              </a>
              <button
                type="button"
                className="btn-block"
                style={{ flex: 1, background: 'rgba(74,14,27,0.08)', color: '#4A0E1B', border: '1px solid rgba(74,14,27,0.2)' }}
                onClick={copyLink}
              >
                {copied ? 'Link Copied!' : 'Copy Invite Link'}
              </button>
            </div>
          </section>
        )}

        {activeTab > 0 && (() => {
          const day = wedding.days[activeTab - 1];
          const isDay2 = day.id === 'day2';

          return (
            <section>
              <div style={{ textAlign: 'center', marginBottom: 14 }}>
                <span className="day-pill" style={{ background: 'rgba(255,255,255,0.92)', color: '#24060D' }}>
                  {day.pill}
                </span>
              </div>

              {day.events.map((ev, eIdx) => {
                const isHaldi = isDay2 && eIdx === 0;
                const isRing = isDay2 && eIdx === 1;
                const cardClass = isHaldi ? 'haldi-card' : isRing ? 'ring-card' : 'heritage-card';

                return (
                  <div key={ev.id}>
                    {isRing && <div className="day2-divider">Evening Gala</div>}
                    <div className={cardClass}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            padding: '4px 10px',
                            borderRadius: 999,
                            fontSize: 10,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            background: isRing ? 'rgba(226,212,186,0.16)' : 'rgba(74,14,27,0.08)',
                            color: isRing ? '#E2D4BA' : isHaldi ? '#1D4ED8' : '#4A0E1B',
                          }}
                        >
                          {ev.badge}
                        </span>
                        <span style={{ fontSize: 11.5, fontWeight: 700, color: isRing ? '#E2D4BA' : '#DB2777' }}>
                          {ev.time}
                        </span>
                      </div>

                      <h2 className="serif" style={{ fontSize: 26, marginTop: 10, lineHeight: 1.2 }}>
                        {ev.title}
                      </h2>
                      <p style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{ev.note}</p>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          margin: '14px 0',
                          padding: '9px 12px',
                          borderRadius: 10,
                          background: isRing ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.72)',
                          border: isRing ? '1px solid rgba(226,212,186,0.25)' : '1px solid rgba(212,175,55,0.35)',
                        }}
                      >
                        <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                          Dress Code
                        </span>
                        <span style={{ fontSize: 11.5, fontWeight: 700 }}>{ev.dressCode.join(' • ')}</span>
                      </div>

                      <p style={{ fontSize: 12, lineHeight: 1.5, opacity: 0.92 }}>
                        <strong>{ev.venue}</strong>
                        <br />
                        {ev.address}
                      </p>

                      <div className="btn-grid-3">
                        <a
                          href={ev.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-block"
                          style={{
                            background: isRing ? '#E2D4BA' : '#2563EB',
                            color: isRing ? '#1F2A44' : '#fff',
                          }}
                        >
                          Maps
                        </a>
                        <a
                          href={ev.gcalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-block"
                          style={{
                            background: isRing ? 'rgba(255,255,255,0.1)' : '#fff',
                            color: isRing ? '#fff' : '#4A0E1B',
                            border: isRing ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(74,14,27,0.25)',
                          }}
                        >
                          Google Cal
                        </a>
                        <button
                          type="button"
                          className="btn-block"
                          style={{
                            background: isRing ? 'transparent' : '#4A0E1B',
                            color: isRing ? '#E2D4BA' : '#fff',
                            border: isRing ? '1px solid #E2D4BA' : 'none',
                          }}
                          onClick={() => downloadICS(ev)}
                        >
                          .ics File
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>
          );
        })()}
      </main>
    </>
  );
}
