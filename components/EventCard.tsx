import wedding from '@/data/wedding.json';

export type WeddingEvent = (typeof wedding.days)[number]['events'][number];

interface EventCardProps {
  event: WeddingEvent;
  variant: 'heritage' | 'haldi' | 'ring';
}

export default function EventCard({ event, variant }: EventCardProps) {
  const isHaldi = variant === 'haldi';
  const isRing = variant === 'ring';
  const cardClass = isHaldi ? 'haldi-card' : isRing ? 'ring-card' : 'heritage-card';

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
            background: isRing ? 'rgba(226,212,186,0.16)' : 'rgba(74,14,27,0.08)',
            color: isRing ? '#E2D4BA' : isHaldi ? '#1D4ED8' : '#4A0E1B',
          }}
        >
          {event.badge}
        </span>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: isRing ? '#E2D4BA' : '#DB2777' }}>
          {event.time}
        </span>
      </div>

      <h2 className="serif" style={{ fontSize: 26, marginTop: 10, lineHeight: 1.2 }}>
        {event.title}
      </h2>
      <p style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{event.note}</p>

      {event.timeline && event.timeline.length > 0 && (
        <div className="timeline-list">
          {event.timeline.map((item) => (
            <div key={item.title} className="timeline-row">
              <div className="timeline-time">
                <span className="timeline-time-main" style={{ color: isRing ? '#E2D4BA' : '#B8891E' }}>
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
          background: isRing ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.72)',
          border: isRing ? '1px solid rgba(226,212,186,0.25)' : '1px solid rgba(212,175,55,0.35)',
        }}
      >
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          Dress Code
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
            background: isRing ? '#E2D4BA' : '#2563EB',
            color: isRing ? '#1F2A44' : '#fff',
          }}
        >
          Maps
        </a>
        <a
          href={event.gcalUrl}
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
          onClick={downloadICS}
        >
          .ics File
        </button>
      </div>
    </div>
  );
}
