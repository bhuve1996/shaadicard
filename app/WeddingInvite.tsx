'use client';

import { useEffect, useRef, useState } from 'react';
import wedding from '@/data/wedding.json';
import { useWeddingAudio } from '@/lib/useWeddingAudio';
import CurtainCover from '@/components/CurtainCover';
import FloatingBar from '@/components/FloatingBar';
import CoverTab from '@/components/CoverTab';
import EventCard from '@/components/EventCard';

const THEMES = ['cover', 'day1', 'day2', 'day3'] as const;

export default function WeddingInvite() {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);
  const { isPlaying, startMusic, toggleMusic } = useWeddingAudio();
  const touchStartX = useRef<number | null>(null);

  const totalTabs = wedding.days.length + 1;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff < 0 && activeTab < totalTabs - 1) setActiveTab((t) => t + 1);
      if (diff > 0 && activeTab > 0) setActiveTab((t) => t - 1);
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    document.body.dataset.theme = THEMES[activeTab] ?? 'cover';
  }, [activeTab]);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${wedding.share.whatsappText} ${wedding.share.url}`
  )}`;

  const activeDay = activeTab > 0 ? wedding.days[activeTab - 1] : null;

  return (
    <>
      <div
        id="yt-bg-player"
        aria-hidden="true"
        style={{ position: 'fixed', width: 1, height: 1, opacity: 0, pointerEvents: 'none', bottom: 0, left: 0 }}
      />
      <CurtainCover
        open={curtainOpen}
        onOpen={() => {
          setCurtainOpen(true);
          startMusic();
        }}
      />

      <FloatingBar
        isPlaying={isPlaying}
        onToggleMusic={toggleMusic}
        whatsappUrl={whatsappUrl}
      />

      <main className="shell" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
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
          <CoverTab whatsappUrl={whatsappUrl} onViewItinerary={() => setActiveTab(1)} />
        )}

        {activeDay && (
          <section>
            <div style={{ textAlign: 'center', marginBottom: 14 }}>
              <span className="day-pill" style={{ background: 'rgba(255,255,255,0.92)', color: '#24060D' }}>
                {activeDay.pill}
              </span>
              {activeDay.id === 'day2' && (
                <p style={{ fontSize: 12, color: '#F3E3B8', marginTop: 6, letterSpacing: '0.04em' }}>
                  {activeDay.subtitle}
                </p>
              )}
            </div>

            {activeDay.events.map((ev, eIdx) => {
              const isDay2 = activeDay.id === 'day2';
              const variant = isDay2 ? (eIdx === 0 ? 'haldi' : 'ring') : 'heritage';

              return (
                <div key={ev.id}>
                  {isDay2 && eIdx === 1 && (
                    <div className="day2-timeline-connector">
                      <div className="day2-timeline-line" />
                      <div className="day2-divider">Evening Gala</div>
                      <div className="day2-timeline-line" />
                    </div>
                  )}
                  <EventCard event={ev} variant={variant} />
                </div>
              );
            })}
          </section>
        )}
      </main>
    </>
  );
}
