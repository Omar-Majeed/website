import type { Deal } from '@/features/deals/types';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function DealsRadar({ liveDeals, scheduledDeals }: { liveDeals: Deal[]; scheduledDeals: Deal[] }) {
  return (
    <section className="deals-radar section" aria-labelledby="deals-radar-title">
      <div className="shell deals-radar__grid">
        <div className="deals-radar__intro">
          <p className="eyebrow">The weekly radar</p>
          <h2 className="display" id="deals-radar-title">Know when it drops.</h2>
          <p>Day-specific offers only light up when their availability is confirmed. Upcoming deals stay read-only until their real start time.</p>
        </div>
        <div className="deals-week">
          {days.map((day, dayIndex) => {
            const available = liveDeals.filter((deal) => !deal.availability.daysOfWeek?.length || deal.availability.daysOfWeek.includes(dayIndex as 0 | 1 | 2 | 3 | 4 | 5 | 6));
            return <div className={available.length ? 'has-deal' : ''} key={day}><strong>{day}</strong><span>{available.length ? `${available.length} live` : 'No drop'}</span></div>;
          })}
        </div>
        <div className="deals-upcoming">
          <span>Upcoming drops</span>
          {scheduledDeals.length ? scheduledDeals.slice(0, 3).map((deal) => (
            <article key={deal.id}><div><strong>{deal.title}</strong><p>{deal.shortDescription}</p></div><time dateTime={deal.availability.startsAt}>{new Date(deal.availability.startsAt!).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', timeZone: 'Australia/Sydney' })}</time></article>
          )) : <p>No future promotion has been confirmed yet. This area stays quiet until there is a real date to announce.</p>}
        </div>
      </div>
    </section>
  );
}
