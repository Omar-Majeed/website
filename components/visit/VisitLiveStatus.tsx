'use client';

import { useEffect, useState } from 'react';
import { business } from '@/data/site';

const dayOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
const minutes = (time: string) => { const [hour, minute] = time.split(':').map(Number); return hour * 60 + minute; };
const displayTime = (time: string) => {
  const [rawHour, minute] = time.split(':').map(Number);
  const suffix = rawHour >= 12 ? 'pm' : 'am';
  const hour = rawHour % 12 || 12;
  return `${hour}:${String(minute).padStart(2, '0')} ${suffix}`;
};

function currentStatus() {
  const parts = new Intl.DateTimeFormat('en-AU', {
    timeZone: business.timezone,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const day = parts.find((part) => part.type === 'weekday')?.value as typeof dayOrder[number];
  const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? 0);
  const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? 0);
  const nowMinutes = hour * 60 + minute;
  const today = business.hours.find((entry) => entry.day === day)!;
  const previousDay = dayOrder[(dayOrder.indexOf(day) + 6) % 7];
  const previous = business.hours.find((entry) => entry.day === previousDay)!;

  if (previous.closesNextDay && nowMinutes < minutes(previous.closes)) {
    return { open: true, label: `Open now · closes ${displayTime(previous.closes)}`, day, clock: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
  }
  if (nowMinutes >= minutes(today.opens)) {
    return { open: true, label: `Open now · closes ${displayTime(today.closes)}`, day, clock: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
  }
  return { open: false, label: `Closed · opens ${displayTime(today.opens)}`, day, clock: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

export function VisitLiveStatus({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<ReturnType<typeof currentStatus> | null>(null);
  useEffect(() => {
    const refresh = () => setStatus(currentStatus());
    refresh();
    const interval = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className={`visit-live-status${status?.open ? ' is-open' : ''}${compact ? ' is-compact' : ''}`} aria-live="polite">
      <i aria-hidden="true" />
      <div><strong>{status?.label ?? 'Checking today’s hours…'}</strong>{!compact && <span>{status ? `${status.day} · ${status.clock} Sydney time` : 'Australia/Sydney'}</span>}</div>
    </div>
  );
}

