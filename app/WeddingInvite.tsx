'use client';

import { useEffect, useRef, useState } from 'react';
import wedding from '@/data/wedding.json';
import { COPY, DAYS_HI, Lang, LocalizedDay, LocalizedEvent } from '@/lib/i18n';
import { useWeddingAudio } from '@/lib/useWeddingAudio';
import WelcomeGate from '@/components/WelcomeGate';
import CurtainCover from '@/components/CurtainCover';
import FloatingBar from '@/components/FloatingBar';
import CoverTab from '@/components/CoverTab';
import EventCard from '@/components/EventCard';
import ClassicInvite from '@/components/ClassicInvite';
import ScheduleModal from '@/components/ScheduleModal';

const THEMES = ['cover', 'day1', 'day2', 'day3'] as const;

export default function WeddingInvite() {
  const [hasChosenStart, setHasChosenStart] = useState(false);
  const [musicPref, setMusicPref] = useState(true);
  const [lang, setLang] = useState<Lang>('en');
  const [viewMode, setViewMode] = useState<'interactive' | 'classic'>('interactive');
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [tabDirection, setTabDirection] = useState<'right' | 'left'>('right');
  const [revealedEvents, setRevealedEvents] = useState<Record<string, boolean>>({});
  const [detailedEvent, setDetailedEvent] = useState<LocalizedEvent | null>(null);
  const [showCrew, setShowCrew] = useState(false);
  const { isPlaying, startMusic, toggleMusic } = useWeddingAudio();
  const touchStartPos = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('lang') === 'hi') {
      setLang('hi');
    }
    if (params.get('crew') === '1' || params.get('mode') === 'crew') {
      setShowCrew(true);
    }
    if (params.get('mode') === 'classic') {
      setViewMode('classic');
      setCurtainOpen(true);
      setHasChosenStart(true);
    }
  }, []);

  useEffect(() => {
    if (viewMode === 'classic') {
      document.body.dataset.theme = 'cover';
    } else {
      document.body.dataset.theme = THEMES[activeTab] ?? 'cover';
    }
  }, [activeTab, viewMode]);

  const syncUrlParams = (nextView: 'interactive' | 'classic', nextLang: Lang) => {
    const url = new URL(window.location.href);
    if (nextView === 'classic') url.searchParams.set('mode', 'classic');
    else url.searchParams.delete('mode');

    if (nextLang === 'hi') url.searchParams.set('lang', 'hi');
    else url.searchParams.delete('lang');

    window.history.replaceState({}, '', url.toString());
  };

  const switchView = (next: 'interactive' | 'classic') => {
    setViewMode(next);
    setCurtainOpen(true);
    setHasChosenStart(true);
    syncUrlParams(next, lang);
  };

  const changeLang = (nextLang: Lang) => {
    setLang(nextLang);
    syncUrlParams(viewMode, nextLang);
  };

  const shareQuery = new URLSearchParams();
  if (viewMode === 'classic') shareQuery.set('mode', 'classic');
  if (lang === 'hi') shareQuery.set('lang', 'hi');
  const queryStr = shareQuery.toString();
  const shareTargetUrl = queryStr ? `${wedding.share.url}/?${queryStr}` : wedding.share.url;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${wedding.share.whatsappText} ${shareTargetUrl}`
  )}`;

  const t = COPY[lang];
  const days: LocalizedDay[] = lang === 'hi' ? DAYS_HI : wedding.days;
  const totalTabs = days.length + 1;
  const activeDay = activeTab > 0 ? days[activeTab - 1] : null;

  const goToTab = (next: number) => {
    setTabDirection(next >= activeTab ? 'right' : 'left');
    setActiveTab(next);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('.event-scratch-foil-layer, .tassel-btn')) {
      touchStartPos.current = null;
      return;
    }
    touchStartPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartPos.current) return;
    const dx = e.changedTouches[0].clientX - touchStartPos.current.x;
    const dy = e.changedTouches[0].clientY - touchStartPos.current.y;
    touchStartPos.current = null;
    // Only swipe if gesture is clearly horizontal (not diagonal scroll or scratch)
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0 && activeTab < totalTabs - 1) goToTab(activeTab + 1);
      if (dx > 0 && activeTab > 0) goToTab(activeTab - 1);
    }
  };

  return (
    <>
      <div
        id="yt-bg-player"
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: 200,
          height: 200,
          left: -9999,
          top: -9999,
          opacity: 0.01,
          pointerEvents: 'none',
        }}
      />

      {!hasChosenStart && (
        <WelcomeGate
          lang={lang}
          onChangeLang={changeLang}
          musicEnabled={musicPref}
          onToggleMusicPref={() => setMusicPref((prev) => !prev)}
          onChooseModern={() => {
            setViewMode('interactive');
            setCurtainOpen(false);
            setHasChosenStart(true);
            syncUrlParams('interactive', lang);
            if (musicPref) startMusic();
          }}
          onChooseClassic={() => {
            switchView('classic');
          }}
        />
      )}

      {hasChosenStart && (
        <CurtainCover
          lang={lang}
          open={curtainOpen}
          isPlaying={isPlaying}
          onOpen={() => setCurtainOpen(true)}
          onOpenClassic={() => switchView('classic')}
          onEnableSound={startMusic}
        />
      )}

      <FloatingBar
        lang={lang}
        onToggleLang={() => changeLang(lang === 'en' ? 'hi' : 'en')}
        viewMode={viewMode}
        onToggleView={() => switchView(viewMode === 'classic' ? 'interactive' : 'classic')}
        isPlaying={isPlaying}
        onToggleMusic={toggleMusic}
        whatsappUrl={whatsappUrl}
      />

      {viewMode === 'classic' ? (
        <ClassicInvite lang={lang} onOpenDetailed={(ev) => setDetailedEvent(ev)} />
      ) : (
        <main className="shell" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <nav className="tabs" role="tablist" aria-label="Wedding Schedule">
            <button
              type="button"
              className={`tab-btn ${activeTab === 0 ? 'active' : ''}`}
              onClick={() => goToTab(0)}
            >
              {t.tabs.cover}
            </button>
            {days.map((day, idx) => (
              <button
                key={day.id}
                type="button"
                className={`tab-btn ${activeTab === idx + 1 ? 'active' : ''}`}
                onClick={() => goToTab(idx + 1)}
              >
                {day.tabLabel}
              </button>
            ))}
          </nav>

          <div
            key={`tab-${activeTab}`}
            className={tabDirection === 'right' ? 'slide-in-right' : 'slide-in-left'}
          >
            {activeTab === 0 && (
              <CoverTab
                lang={lang}
                whatsappUrl={whatsappUrl}
                onViewItinerary={() => goToTab(1)}
                onReplayIntro={() => setCurtainOpen(false)}
              />
            )}

            {activeDay && (
              <section>
                <div style={{ textAlign: 'center', marginBottom: 14 }}>
                  <span className="day-pill" style={{ background: 'rgba(255,253,249,0.92)', color: '#3A2447' }}>
                    {activeDay.pill}
                  </span>
                  {activeDay.id === 'day2' && (
                    <p style={{ fontSize: 12, color: '#3A2447', fontWeight: 600, marginTop: 6 }}>
                      {activeDay.subtitle}
                    </p>
                  )}
                </div>

                {activeDay.events.map((ev, eIdx) => {
                  const variant =
                    activeDay.id === 'day1'
                      ? 'day1'
                      : activeDay.id === 'day2'
                      ? eIdx === 0
                        ? 'haldi'
                        : 'ring'
                      : 'day3';

                  return (
                    <div key={ev.id}>
                      {activeDay.id === 'day2' && eIdx === 1 && (
                        <div className="day2-timeline-connector">
                          <div className="day2-timeline-line" />
                          <div className="day2-divider">{t.event.eveningGala}</div>
                          <div className="day2-timeline-line" />
                        </div>
                      )}
                      <EventCard
                        lang={lang}
                        event={ev}
                        variant={variant}
                        revealed={Boolean(revealedEvents[ev.id])}
                        onReveal={() => setRevealedEvents((prev) => ({ ...prev, [ev.id]: true }))}
                        onOpenDetailed={() => setDetailedEvent(ev)}
                      />
                    </div>
                  );
                })}
              </section>
            )}
          </div>
        </main>
      )}

      <ScheduleModal
        lang={lang}
        event={detailedEvent}
        showCrew={showCrew}
        onToggleCrew={() => setShowCrew((prev) => !prev)}
        onClose={() => setDetailedEvent(null)}
      />
    </>
  );
}
