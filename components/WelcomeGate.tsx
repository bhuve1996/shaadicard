'use client';

import wedding from '@/data/wedding.json';
import { COPY, Lang } from '@/lib/i18n';

interface WelcomeGateProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  musicEnabled: boolean;
  onToggleMusicPref: () => void;
  onChooseModern: () => void;
  onChooseClassic: () => void;
}

export default function WelcomeGate({
  lang,
  onChangeLang,
  musicEnabled,
  onToggleMusicPref,
  onChooseModern,
  onChooseClassic,
}: WelcomeGateProps) {
  const t = COPY[lang];

  return (
    <div className="welcome-gate" role="dialog" aria-modal="true" aria-label="Choose Invitation View">
      <div className="welcome-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, minHeight: 38 }}>
          <div className="lang-switch-row">
            <button
              type="button"
              className={`lang-chip ${lang === 'en' ? 'active' : ''}`}
              onClick={() => onChangeLang('en')}
            >
              English
            </button>
            <button
              type="button"
              className={`lang-chip ${lang === 'hi' ? 'active' : ''}`}
              onClick={() => onChangeLang('hi')}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            className="lang-chip"
            style={{
              minWidth: 112,
              border: '1px solid rgba(212,175,55,0.6)',
              background: musicEnabled ? 'rgba(58,36,71,0.1)' : '#3A2447',
              color: musicEnabled ? '#3A2447' : '#FFFFFF',
            }}
            onClick={onToggleMusicPref}
          >
            {musicEnabled ? `♪ ${t.floating.soundOn}` : `🔇 ${t.floating.soundOff}`}
          </button>
        </div>

        <div style={{ fontSize: 13.5, fontWeight: 700, color: '#3A2447', marginTop: 14 }}>
          {t.invocation}
        </div>
        <div className="monogram-badge" style={{ marginTop: 10 }}>
          {wedding.couple.monogram}
        </div>

        <h1 className="serif" style={{ fontSize: 32, color: '#3A2447', lineHeight: 1.25, minHeight: 40 }}>
          {t.groomFull} &amp; {t.brideFull}
        </h1>
        <p style={{ fontSize: 12.5, fontWeight: 600, color: '#B08D4A', marginTop: 4, minHeight: 18 }}>
          {t.city}
        </p>

        <p style={{ fontSize: 12.5, color: '#5A4468', marginTop: 16, fontWeight: 600 }}>
          {t.welcomeSubtitle}
        </p>

        <div className="welcome-choices">
          <button type="button" className="choice-btn primary" onClick={onChooseModern}>
            <span className="choice-title">{t.modernTitle}</span>
            <span className="choice-desc">{t.modernDesc}</span>
          </button>

          <button type="button" className="choice-btn secondary" onClick={onChooseClassic}>
            <span className="choice-title">{t.classicTitle}</span>
            <span className="choice-desc">{t.classicDesc}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
