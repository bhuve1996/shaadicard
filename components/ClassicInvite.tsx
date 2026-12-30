'use client';

import { useState } from 'react';
import wedding from '@/data/wedding.json';
import { COPY, DAYS_HI, Lang, LocalizedDay, LocalizedEvent } from '@/lib/i18n';

interface ClassicInviteProps {
  lang: Lang;
  onOpenDetailed: (ev: LocalizedEvent) => void;
}

export default function ClassicInvite({ lang, onOpenDetailed }: ClassicInviteProps) {
  const [copiedClassic, setCopiedClassic] = useState(false);
  const t = COPY[lang];
  const days: LocalizedDay[] = lang === 'hi' ? DAYS_HI : wedding.days;

  const langParam = lang === 'hi' ? '&lang=hi' : '';
  const classicShareUrl = `${wedding.share.url}/?mode=classic${langParam}`;

  const copyClassicLink = async () => {
    try {
      const url = `${window.location.origin}/?mode=classic${langParam}`;
      await navigator.clipboard.writeText(`${wedding.share.whatsappText} ${url}`);
      setCopiedClassic(true);
      setTimeout(() => setCopiedClassic(false), 2200);
    } catch {}
  };

  const whatsappClassicUrl = `https://wa.me/?text=${encodeURIComponent(
    `${wedding.share.whatsappText} ${classicShareUrl}`
  )}`;

  return (
    <div className="classic-shell">
      <section className="classic-card">
        <div className="classic-header">
          <div style={{ fontSize: 15, fontWeight: 700, color: '#3A2447' }}>
            {t.invocation}
          </div>
          <div className="monogram-badge" style={{ marginTop: 12 }}>
            {t.monogram}
          </div>
          <p style={{ fontSize: 14, color: '#5A4468', fontWeight: 600 }}>
            {t.blessing}
          </p>

          <h1 className="serif" style={{ fontSize: 38, color: '#3A2447', marginTop: 14, lineHeight: 1.15 }}>
            {t.groomFull}
          </h1>
          <p style={{ fontSize: 14.5, color: '#3F373D', marginTop: 4 }}>{t.groomParents}</p>

          <div className="serif" style={{ fontSize: 26, color: '#B08D4A', margin: '8px 0', fontWeight: 700 }}>
            &amp;
          </div>

          <h2 className="serif" style={{ fontSize: 38, color: '#3A2447', lineHeight: 1.15 }}>
            {t.brideFull}
          </h2>
          <p style={{ fontSize: 14.5, color: '#3F373D', marginTop: 4 }}>{t.brideParents}</p>

          <p style={{ fontSize: 14.5, color: '#3F373D', marginTop: 14, lineHeight: 1.6, fontStyle: 'italic' }}>
            {t.inviteLine}
          </p>

          <div className="classic-date-banner">
            <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#B08D4A' }}>
              {t.classic.celebrationLabel}
            </div>
            <div className="serif" style={{ fontSize: 26, fontWeight: 700, color: '#3A2447', marginTop: 2 }}>
              {t.dateRange}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#5A4468' }}>{t.city}</div>
          </div>
        </div>

        <div className="classic-actions-row no-print">
          <a
            href={whatsappClassicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-block"
            style={{ flex: 1, background: '#15803D', color: '#FFFFFF', fontSize: 12.5, padding: '11px' }}
          >
            {t.classic.shareClassic}
          </a>
          <button
            type="button"
            className="btn-block"
            style={{
              flex: 1,
              background: '#3A2447',
              color: '#FFFFFF',
              fontSize: 12.5,
              padding: '11px',
            }}
            onClick={copyClassicLink}
          >
            {copiedClassic ? t.classic.linkCopied : t.classic.copyClassic}
          </button>
          <button
            type="button"
            className="btn-block"
            style={{
              background: 'rgba(212,175,55,0.2)',
              color: '#3A2447',
              border: '1px solid rgba(212,175,55,0.65)',
              fontSize: 12.5,
              padding: '11px 14px',
            }}
            onClick={() => window.print()}
          >
            {t.classic.printPdf}
          </button>
        </div>
      </section>

      {days.map((day) => (
        <section key={day.id} className="classic-card" style={{ marginTop: 18 }}>
          <div style={{ borderBottom: '1.5px solid rgba(212,175,55,0.45)', paddingBottom: 10, marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B08D4A' }}>
              {day.pill}
            </div>
            <h3 className="serif" style={{ fontSize: 30, color: '#3A2447', marginTop: 4 }}>
              {day.title}
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {day.events.map((ev) => (
              <div key={ev.id} className="classic-event-block">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
                  <h4 className="serif" style={{ fontSize: 24, color: '#3A2447' }}>
                    {ev.title}
                  </h4>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: '#8A1C2E' }}>
                    {ev.time}
                  </span>
                </div>

                {ev.timeline && ev.timeline.length > 0 && (
                  <div className="classic-timeline">
                    {ev.timeline.map((item) => (
                      <div key={item.title} className="classic-tl-item">
                        <div style={{ fontWeight: 700, color: '#B08D4A', minWidth: 88, fontSize: 14 }}>
                          {item.time}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 15.5, color: '#2B2124' }}>{item.title}</div>
                          <div style={{ fontSize: 14, color: '#57534E', marginTop: 1 }}>{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="classic-meta-box">
                  <div>
                    <strong>{t.event.dressCode}:</strong> {ev.dressCode.join(' • ')}
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <strong>{ev.venue}</strong>, {ev.address}
                  </div>
                </div>

                <div className="no-print" style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-block"
                    style={{ flex: 1, background: '#3A2447', color: '#FFFFFF', fontSize: 13, padding: '11px' }}
                  >
                    {t.classic.openMaps}
                  </a>
                  <a
                    href={ev.gcalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-block"
                    style={{
                      flex: 1,
                      background: '#FFFFFF',
                      color: '#3A2447',
                      border: '1px solid rgba(58,36,71,0.35)',
                      fontSize: 13,
                      padding: '11px',
                    }}
                  >
                    {t.classic.addCalendar}
                  </a>
                </div>
                {ev.detailedSchedule && ev.detailedSchedule.length > 0 && (
                  <button
                    type="button"
                    className="btn-block no-print"
                    style={{
                      width: '100%',
                      marginTop: 8,
                      background: 'rgba(237,228,245,0.65)',
                      color: '#3A2447',
                      border: '1px solid rgba(212,175,55,0.55)',
                      fontSize: 13,
                      padding: '10px',
                    }}
                    onClick={() => onOpenDetailed(ev)}
                  >
                    {t.event.detailedBtn}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="classic-card" style={{ marginTop: 18 }}>
        <h3 className="serif" style={{ fontSize: 26, color: '#3A2447', textAlign: 'center', marginBottom: 14 }}>
          {t.classic.regards}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <a href={`tel:${wedding.rsvp.groom.tel}`} className="classic-rsvp-card">
            <div style={{ fontSize: 12, fontWeight: 700, color: '#B08D4A', textTransform: 'uppercase' }}>
              {t.cover.groomRsvpLabel}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#3A2447', marginTop: 4 }}>
              {wedding.rsvp.groom.name}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#15803D', marginTop: 4 }}>
              {t.classic.callPrefix} {wedding.rsvp.groom.phone}
            </div>
          </a>

          <a href={`tel:${wedding.rsvp.bride.tel}`} className="classic-rsvp-card">
            <div style={{ fontSize: 12, fontWeight: 700, color: '#B08D4A', textTransform: 'uppercase' }}>
              {t.cover.brideRsvpLabel}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#3A2447', marginTop: 4 }}>
              {wedding.rsvp.bride.name}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#15803D', marginTop: 4 }}>
              {t.classic.callPrefix} {wedding.rsvp.bride.phone}
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
