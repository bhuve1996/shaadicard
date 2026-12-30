'use client';

import { COPY, Lang, LocalizedEvent } from '@/lib/i18n';

interface ScheduleModalProps {
  lang: Lang;
  event: LocalizedEvent | null;
  showCrew: boolean;
  onToggleCrew: () => void;
  onClose: () => void;
}

export default function ScheduleModal({
  lang,
  event,
  showCrew,
  onToggleCrew,
  onClose,
}: ScheduleModalProps) {
  if (!event) return null;

  const t = COPY[lang].event;
  const items = event.detailedSchedule.filter((item) => showCrew || !item.crewOnly);
  const crewCount = event.detailedSchedule.filter((item) => item.crewOnly).length;

  return (
    <div
      className="schedule-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      onClick={onClose}
    >
      <div className="schedule-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="schedule-modal-header">
          <div>
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B08D4A' }}>
              {t.modalTitle} &bull; {items.length} {lang === 'hi' ? 'कार्यक्रम' : 'Steps'}
            </div>
            <h3 className="serif" style={{ fontSize: 25, color: '#3A2447', lineHeight: 1.15, marginTop: 2 }}>
              {event.title}
            </h3>
            <p style={{ fontSize: 11.5, color: '#5A4468', marginTop: 2 }}>
              {event.venue} &bull; {event.time}
            </p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label={t.closeModal}>
            &times;
          </button>
        </div>

        <div className="schedule-modal-body">
          {items.map((item, idx) => (
            <div
              key={`${item.time}-${idx}`}
              className={`modal-tl-row ${item.crewOnly ? 'is-crew' : ''}`}
            >
              <div className="modal-tl-time">{item.time}</div>
              <div className="modal-tl-line" />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: 14.5, color: '#3A2447' }}>
                    {item.title}
                  </span>
                  {item.crewOnly && (
                    <span className="crew-pill">{t.crewBadge}</span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: '#57534E', marginTop: 2 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="schedule-modal-footer">
          <button
            type="button"
            className="btn-block"
            style={{
              flex: 1,
              background: showCrew ? '#3A2447' : 'rgba(237,228,245,0.75)',
              color: showCrew ? '#FFFFFF' : '#3A2447',
              border: '1px solid rgba(212,175,55,0.5)',
              fontSize: 11.5,
              padding: '10px 12px',
            }}
            onClick={onToggleCrew}
          >
            {showCrew ? t.crewToggleOn : `${t.crewToggleOff} (+${crewCount})`}
          </button>
          <button
            type="button"
            className="btn-block"
            style={{
              background: '#B08D4A',
              color: '#FFFFFF',
              padding: '10px 18px',
              fontSize: 11.5,
            }}
            onClick={onClose}
          >
            {t.closeModal}
          </button>
        </div>
      </div>
    </div>
  );
}
