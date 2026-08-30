'use client';

import { useEffect, useState } from 'react';
import { business } from '@/data/site';
import { VisitLiveStatus } from './VisitLiveStatus';

const displayTime = (time: string) => {
  const [rawHour, minute] = time.split(':').map(Number);
  return `${rawHour % 12 || 12}:${String(minute).padStart(2, '0')} ${rawHour >= 12 ? 'pm' : 'am'}`;
};

export function VisitPlanner() {
  const [selectedDay, setSelectedDay] = useState<string>(business.hours[0].day);
  useEffect(() => {
    setSelectedDay(new Intl.DateTimeFormat('en-AU', { weekday: 'long', timeZone: business.timezone }).format(new Date()));
  }, []);
  const selected = business.hours.find((entry) => entry.day === selectedDay) ?? business.hours[0];

  return (
    <section className="visit-planner section" aria-labelledby="visit-planner-title">
      <div className="shell visit-planner__grid">
        <div className="visit-planner__intro"><p className="eyebrow">Plan your stop</p><h2 className="display" id="visit-planner-title">Lunch through late night.</h2><p>Choose a day to see the currently published hours. Because closing times run past midnight, the late-night close belongs to the previous opening day.</p><VisitLiveStatus compact /></div>
        <div className="visit-hours-card">
          <div className="visit-hours-card__days" role="tablist" aria-label="Opening hours by day">
            {business.hours.map((entry) => <button type="button" role="tab" aria-selected={selectedDay === entry.day} className={selectedDay === entry.day ? 'is-active' : ''} onClick={() => setSelectedDay(entry.day)} key={entry.day}><span>{entry.day.slice(0, 3)}</span><small>{displayTime(entry.opens)}</small></button>)}
          </div>
          <div className="visit-hours-card__selected"><div><span>{selected.day}</span><strong className="display">{displayTime(selected.opens)}<i>to</i>{displayTime(selected.closes)}</strong><small>{selected.closesNextDay ? 'Closes after midnight' : 'Same-day close'}</small></div><b aria-hidden="true">OPEN</b></div>
          <p>{business.hoursNote}</p>
        </div>
      </div>
    </section>
  );
}

