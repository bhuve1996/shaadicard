'use client';

import { useEffect, useRef } from 'react';
import { COPY, Lang, LocalizedEvent } from '@/lib/i18n';

export type WeddingEvent = LocalizedEvent;

interface EventCardProps {
  lang: Lang;
  event: WeddingEvent;
  variant: 'day1' | 'haldi' | 'ring' | 'day3';
  revealed: boolean;
  onReveal: () => void;
  onOpenDetailed: () => void;
}

export default function EventCard({ lang, event, variant, revealed, onReveal, onOpenDetailed }: EventCardProps) {
  const isDay1 = variant === 'day1';
  const isHaldi = variant === 'haldi';
  const isRing = variant === 'ring';
  const isDay3 = variant === 'day3';
  const t = COPY[lang].event;

  const cardClass = isDay1
    ? 'day1-card'
    : isHaldi
    ? 'haldi-card'
    : isRing
    ? 'ring-card'
    : 'day3-card';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const moveTickRef = useRef(0);

  useEffect(() => {
    if (revealed || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = canvas.offsetWidth || 380);
    const h = (canvas.height = canvas.offsetHeight || 280);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (isRing) {
      grad.addColorStop(0, '#2C153B');
      grad.addColorStop(0.35, '#8A6B2F');
      grad.addColorStop(0.55, '#E6C98A');
      grad.addColorStop(1, '#1F2A44');
    } else if (isHaldi) {
      grad.addColorStop(0, '#BFE0F5');
      grad.addColorStop(0.45, '#E6C98A');
      grad.addColorStop(1, '#F2C1D6');
    } else {
      grad.addColorStop(0, '#C59B27');
      grad.addColorStop(0.35, '#F5E7C4');
      grad.addColorStop(0.65, '#D4AF37');
      grad.addColorStop(1, '#A67C2E');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.5, h);
      ctx.stroke();
    }

    ctx.strokeStyle = isRing ? 'rgba(230, 201, 138, 0.6)' : 'rgba(58, 36, 71, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    ctx.fillStyle = isRing ? 'rgba(230, 201, 138, 0.2)' : 'rgba(58, 36, 71, 0.12)';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('H & B', w / 2, h / 2 - 14);

    ctx.fillStyle = isRing ? '#FFFDF9' : '#3A2447';
    ctx.font = 'bold 14.5px Georgia, serif';
    ctx.fillText(t.scratchTitle, w / 2, h / 2 + 18);

    ctx.font = '600 11px sans-serif';
    ctx.fillStyle = isRing ? '#E6C98A' : '#56326B';
    ctx.fillText(t.scratchSub, w / 2, h / 2 + 38);
  }, [revealed, isRing, isHaldi, t.scratchTitle, t.scratchSub]);

  const spawnSparkles = (x?: number, y?: number, count = 12) => {
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('div');
      sp.className = 'sparkle';
      if (x !== undefined && y !== undefined) {
        sp.style.left = `${x + (Math.random() - 0.5) * 32}px`;
        sp.style.top = `${y + (Math.random() - 0.5) * 32}px`;
      } else {
        sp.style.left = `${22 + Math.random() * 56}vw`;
        sp.style.top = `${35 + Math.random() * 30}vh`;
      }
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 2200);
    }
  };

  const triggerReveal = () => {
    if (!revealed) {
      spawnSparkles(undefined, undefined, 16);
      onReveal();
    }
  };

  const checkCoverage = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 16;
    for (let i = 3; i < data.length; i += step) {
      if (data[i] < 128) cleared++;
    }
    const pct = cleared / (data.length / step);
    if (pct >= 0.32) {
      triggerReveal();
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const brush = ctx.createRadialGradient(x, y, 6, x, y, 28);
    brush.addColorStop(0, 'rgba(0,0,0,1)');
    brush.addColorStop(0.75, 'rgba(0,0,0,0.85)');
    brush.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    moveTickRef.current += 1;
    if (moveTickRef.current % 4 === 0) {
      spawnSparkles(clientX, clientY, 2);
    }
    if (moveTickRef.current % 10 === 0) {
      checkCoverage(canvas, ctx);
    }
  };

  const downloadICS = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ShaadiCard//Wedding Invite//EN',
      'BEGIN:VEVENT',
      `DTSTART:${event.icsStart}`,
      `DTEND:${event.icsEnd}`,
      `SUMMARY:${event.icsSummary}`,
      `LOCATION:${event.venue}, ${event.address}`,
      `DESCRIPTION:${event.note} | Dress Code: ${event.dressCode.join(', ')}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:Reminder: ${event.icsSummary}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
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
            background: isRing
              ? 'rgba(230,218,242,0.16)'
              : isHaldi
              ? 'rgba(37,99,235,0.12)'
              : isDay1
              ? 'rgba(45,74,34,0.1)'
              : 'rgba(122,35,50,0.1)',
            color: isRing ? '#E6DAF2' : isHaldi ? '#1D4ED8' : isDay1 ? '#2D4A22' : '#7A2332',
          }}
        >
          {event.badge}
        </span>
        <span
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            color: isRing ? '#E6C98A' : isHaldi ? '#DB2777' : isDay1 ? '#B08D4A' : '#7A2332',
          }}
        >
          {event.time}
        </span>
      </div>

      <h2 className="serif" style={{ fontSize: 26, marginTop: 10, lineHeight: 1.2 }}>
        {event.title}
      </h2>
      <p style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{event.note}</p>

      <div className="event-scratch-wrap">
        <div className={`event-scratch-foil-layer ${revealed ? 'cleared' : ''}`}>
          <canvas
            ref={canvasRef}
            className="event-scratch-canvas"
            onTouchStart={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            onPointerDown={(e) => {
              drawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (drawingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerCancel={() => {
              drawingRef.current = false;
            }}
          />
          <button type="button" className="scratch-quick-btn" onClick={triggerReveal}>
            {t.unveilTap}
          </button>
        </div>

        <div style={{ padding: '4px 0' }}>
          {event.timeline && event.timeline.length > 0 && (
            <div className="timeline-list">
              {event.timeline.map((item) => (
                <div key={item.title} className="timeline-row">
                  <div className="timeline-time">
                    <span
                      className="timeline-time-main"
                      style={{ color: isRing ? '#E6C98A' : isHaldi ? '#2563EB' : '#B08D4A' }}
                    >
                      {item.time}
                    </span>
                    <span className="timeline-time-sub">{item.sub}</span>
                  </div>
                  <div className="timeline-bar" />
                  <div className="timeline-info">
                    <div className="timeline-title">{item.title}</div>
                    <div className="timeline-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              margin: '14px 0',
              padding: '9px 12px',
              borderRadius: 10,
              background: isRing ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.72)',
              border: isRing ? '1px solid rgba(230,201,138,0.35)' : '1px solid rgba(212,175,55,0.4)',
            }}
          >
            <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              {t.dressCode}
            </span>
            <span style={{ fontSize: 11.5, fontWeight: 700 }}>{event.dressCode.join(' • ')}</span>
          </div>

          <p style={{ fontSize: 12, lineHeight: 1.5, opacity: 0.92 }}>
            <strong>{event.venue}</strong>
            <br />
            {event.address}
          </p>

          <div className="btn-grid-3">
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-block"
              style={{
                background: isRing ? '#E6C98A' : isHaldi ? '#2563EB' : isDay1 ? '#2D4A22' : '#7A2332',
                color: isRing ? '#1F2A44' : '#FFFFFF',
              }}
            >
              {t.maps}
            </a>
            <a
              href={event.gcalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-block"
              style={{
                background: isRing ? 'rgba(255,255,255,0.1)' : '#FFFFFF',
                color: isRing ? '#FFFFFF' : isDay1 ? '#2D4A22' : '#3A2447',
                border: isRing ? '1px solid rgba(255,255,255,0.35)' : '1px solid rgba(58,36,71,0.25)',
              }}
            >
              {t.gcal}
            </a>
            <button
              type="button"
              className="btn-block"
              style={{
                background: isRing ? 'transparent' : isHaldi ? '#DB2777' : isDay3 ? '#C59B27' : '#C5A049',
                color: isRing ? '#E6C98A' : '#FFFFFF',
                border: isRing ? '1px solid #E6C98A' : 'none',
              }}
              onClick={downloadICS}
            >
              {t.ics}
            </button>
          </div>

          {event.detailedSchedule && event.detailedSchedule.length > 0 && (
            <button
              type="button"
              className="btn-block"
              style={{
                width: '100%',
                marginTop: 10,
                background: isRing ? 'rgba(230,218,242,0.14)' : 'rgba(58,36,71,0.08)',
                color: isRing ? '#E6C98A' : '#3A2447',
                border: isRing ? '1px solid rgba(230,201,138,0.45)' : '1px solid rgba(212,175,55,0.5)',
                padding: '10px',
              }}
              onClick={onOpenDetailed}
            >
              {t.detailedBtn}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
