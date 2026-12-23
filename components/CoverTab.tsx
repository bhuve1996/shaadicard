'use client';

import { useEffect, useRef, useState } from 'react';
import wedding from '@/data/wedding.json';

interface CoverTabProps {
  whatsappUrl: string;
  onViewItinerary: () => void;
  onReplayIntro: () => void;
}

export default function CoverTab({ whatsappUrl, onViewItinerary, onReplayIntro }: CoverTabProps) {
  const [copied, setCopied] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [pullNudge, setPullNudge] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const dragStartY = useRef<number | null>(null);
  const didPullRef = useRef(false);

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

  const spawnBurst = () => {
    for (let i = 0; i < 12; i++) {
      const sp = document.createElement('div');
      sp.className = 'sparkle';
      sp.style.left = `${30 + Math.random() * 40}vw`;
      sp.style.top = `${42 + Math.random() * 20}vh`;
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 2200);
    }
  };

  const revealDates = () => {
    if (!dateRevealed) {
      spawnBurst();
      setDateRevealed(true);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        `${wedding.share.whatsappText} ${window.location.href}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const readyToPop = pullOffset >= 64;

  return (
    <section className="heritage-card" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#3A2447', marginBottom: 4 }}>
        {wedding.couple.invocation}
      </div>

      <div className="monogram-badge">{wedding.couple.monogram}</div>

      <p style={{ fontSize: 11.5, color: '#6B4F6E', fontWeight: 600, letterSpacing: '0.04em' }}>
        {wedding.couple.blessing}
      </p>

      <div style={{ marginTop: 12 }}>
        <h1 className="serif" style={{ fontSize: 33, color: '#3A2447', lineHeight: 1.15 }}>
          {wedding.couple.groomFull}
        </h1>
        <p style={{ fontSize: 11.5, color: '#4B4248', marginTop: 2 }}>{wedding.couple.groomParents}</p>

        <div className="serif" style={{ fontSize: 22, color: '#B08D4A', margin: '5px 0', fontWeight: 700 }}>
          &amp;
        </div>

        <h2 className="serif" style={{ fontSize: 33, color: '#3A2447', lineHeight: 1.15 }}>
          {wedding.couple.brideFull}
        </h2>
        <p style={{ fontSize: 11.5, color: '#4B4248', marginTop: 2 }}>{wedding.couple.brideParents}</p>
      </div>

      <p style={{ fontSize: 12.5, color: '#4B4248', marginTop: 12, lineHeight: 1.55, fontStyle: 'italic' }}>
        {wedding.couple.inviteLine}
      </p>

      {!dateRevealed && (
        <div className="tassel-wrap">
          <div className="tassel-track">
            <div className="tassel-anchor" aria-hidden="true" />
            <div className="tassel-guide-rail" aria-hidden="true" />
            <div className={`tassel-target-ring ${readyToPop ? 'active' : ''}`} aria-hidden="true">
              {readyToPop ? '✨' : '↓'}
            </div>

            <button
              type="button"
              className={`tassel-btn ${isDragging ? 'dragging' : ''} ${readyToPop ? 'ready' : ''}`}
              aria-label="Drag and pull down the silk tassel to reveal the wedding date"
              onPointerDown={(e) => {
                dragStartY.current = e.clientY;
                didPullRef.current = false;
                setIsDragging(true);
                setPullNudge(false);
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (dragStartY.current === null) return;
                const rawDelta = Math.max(0, e.clientY - dragStartY.current);
                if (rawDelta > 6) didPullRef.current = true;
                const clamped = Math.min(86, rawDelta * 0.85);
                setPullOffset(clamped);
              }}
              onPointerUp={() => {
                if (pullOffset >= 64) {
                  revealDates();
                } else if (!didPullRef.current) {
                  setPullNudge(true);
                  setTimeout(() => setPullNudge(false), 1600);
                }
                dragStartY.current = null;
                setIsDragging(false);
                setPullOffset(0);
              }}
              onPointerCancel={() => {
                dragStartY.current = null;
                setIsDragging(false);
                setPullOffset(0);
              }}
            >
              <span className="tassel-cord" style={{ height: `${22 + pullOffset}px` }} />
              <svg className="tassel-svg" width="44" height="58" viewBox="0 0 44 58" fill="none" aria-hidden="true">
                <circle cx="22" cy="10" r="8" fill="#D4AF37" stroke="#FFFDF9" strokeWidth="2" />
                <circle cx="22" cy="10" r="3.5" fill="#3A2447" />
                <path d="M14 18 H30 L28 24 H16 Z" fill="#B08D4A" stroke="#FFFDF9" strokeWidth="1" />
                <path d="M16 24 L10 54 L15 56 L19 24 Z" fill="#56326B" />
                <path d="M19 24 L17 56 L22 57 L22 24 Z" fill="#3A2447" />
                <path d="M22 24 L22 57 L27 56 L25 24 Z" fill="#6B3FA0" />
                <path d="M25 24 L29 56 L34 54 L28 24 Z" fill="#3A2447" />
                <line x1="22" y1="24" x2="22" y2="56" stroke="#E6C98A" strokeWidth="1" strokeOpacity="0.65" />
              </svg>
            </button>
          </div>
          <span className="tassel-hint">
            {readyToPop
              ? '✨ Release Now to Reveal!'
              : pullNudge
              ? '👇 Hold & Drag Down into the Gold Ring'
              : '🎀 Drag & Pull Down to Reveal Date'}
          </span>
        </div>
      )}

      <div className={`date-reveal-panel ${dateRevealed ? 'revealed' : ''}`}>
        <div className="date-banner-glow">
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#B08D4A' }}>
            Save the Dates
          </div>
          <p className="serif" style={{ fontSize: 22, fontWeight: 700, color: '#3A2447', marginTop: 2 }}>
            {wedding.couple.dateRange}
          </p>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#6B4F6E' }}>{wedding.couple.city}</p>
        </div>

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
          style={{ width: '100%', background: '#3A2447', color: '#FFFFFF', padding: '12px' }}
          onClick={onViewItinerary}
        >
          View Wedding Itinerary &rarr;
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14, textAlign: 'left', fontSize: 11.5 }}>
        <div style={{ padding: '10px', borderRadius: 12, background: 'rgba(237,228,245,0.65)', border: '1px solid rgba(212,175,55,0.4)' }}>
          <strong style={{ color: '#3A2447' }}>{wedding.rsvp.groom.label}</strong>
          <br />
          {wedding.rsvp.groom.name}
          <br />
          <a href={`tel:${wedding.rsvp.groom.tel}`} style={{ color: '#3A2447', fontWeight: 700, textDecoration: 'none' }}>
            {wedding.rsvp.groom.phone}
          </a>
        </div>
        <div style={{ padding: '10px', borderRadius: 12, background: 'rgba(237,228,245,0.65)', border: '1px solid rgba(212,175,55,0.4)' }}>
          <strong style={{ color: '#3A2447' }}>{wedding.rsvp.bride.label}</strong>
          <br />
          {wedding.rsvp.bride.name}
          <br />
          <a href={`tel:${wedding.rsvp.bride.tel}`} style={{ color: '#3A2447', fontWeight: 700, textDecoration: 'none' }}>
            {wedding.rsvp.bride.phone}
          </a>
        </div>
      </div>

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
          style={{
            flex: 1,
            background: 'rgba(58,36,71,0.08)',
            color: '#3A2447',
            border: '1px solid rgba(58,36,71,0.22)',
          }}
          onClick={copyLink}
        >
          {copied ? 'Copied!' : 'Copy Invite'}
        </button>
        <button
          type="button"
          className="btn-block"
          style={{
            background: 'rgba(212,175,55,0.16)',
            color: '#3A2447',
            border: '1px solid rgba(212,175,55,0.55)',
            padding: '9px 12px',
          }}
          onClick={onReplayIntro}
        >
          Replay Intro
        </button>
      </div>
    </section>
  );
}
