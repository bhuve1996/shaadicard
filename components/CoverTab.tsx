'use client';

import { useEffect, useState } from 'react';
import wedding from '@/data/wedding.json';

interface CoverTabProps {
  whatsappUrl: string;
  onViewItinerary: () => void;
}

export default function CoverTab({ whatsappUrl, onViewItinerary }: CoverTabProps) {
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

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

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="heritage-card" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#8A1C2E', marginBottom: 6 }}>
        {wedding.couple.invocation}
      </div>
      <p style={{ fontSize: 11.5, color: '#6B4F3A', fontWeight: 600, letterSpacing: '0.04em' }}>
        {wedding.couple.blessing}
      </p>

      <div style={{ marginTop: 14 }}>
        <h1 className="serif" style={{ fontSize: 32, color: '#4A0E1B', lineHeight: 1.15 }}>
          {wedding.couple.groomFull}
        </h1>
        <p style={{ fontSize: 11.5, color: '#57534E', marginTop: 2 }}>{wedding.couple.groomParents}</p>

        <div className="serif" style={{ fontSize: 22, color: '#B8891E', margin: '6px 0', fontWeight: 700 }}>
          &amp;
        </div>

        <h2 className="serif" style={{ fontSize: 32, color: '#4A0E1B', lineHeight: 1.15 }}>
          {wedding.couple.brideFull}
        </h2>
        <p style={{ fontSize: 11.5, color: '#57534E', marginTop: 2 }}>{wedding.couple.brideParents}</p>
      </div>

      <p style={{ fontSize: 12.5, color: '#4B5563', marginTop: 14, lineHeight: 1.55, fontStyle: 'italic' }}>
        {wedding.couple.inviteLine}
      </p>
      <p style={{ fontSize: 12.5, fontWeight: 700, color: '#7C2D12', marginTop: 8 }}>
        {wedding.couple.dateRange} &bull; {wedding.couple.city}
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
        onClick={onViewItinerary}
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
          style={{
            flex: 1,
            background: 'rgba(74,14,27,0.08)',
            color: '#4A0E1B',
            border: '1px solid rgba(74,14,27,0.2)',
          }}
          onClick={copyLink}
        >
          {copied ? 'Link Copied!' : 'Copy Invite Link'}
        </button>
      </div>
    </section>
  );
}
