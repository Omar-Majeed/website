import { deals } from '@/data/deals';
import type { Deal, DealCategory, DealOrderMode } from './types';

export const dealCategories: Array<{ value: 'all' | DealCategory; label: string }> = [
  { value: 'all', label: 'All deals' },
  { value: 'solo', label: 'Solo feeds' },
  { value: 'two-person', label: 'Meals for two' },
  { value: 'family', label: 'Family & group' },
  { value: 'weekday', label: 'Weekday specials' },
  { value: 'limited', label: 'Limited drops' },
];

export const dealLocationId = 'chester-hill';
const weekdayIndex: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function getDeal(dealId: string) {
  return deals.find((deal) => deal.id === dealId);
}

export function isDealAvailable(
  deal: Deal,
  at = new Date(),
  orderMode?: DealOrderMode,
) {
  if (deal.status !== 'active') return false;
  if (!deal.availability.locationIds.includes(dealLocationId)) return false;
  if (orderMode && !deal.availability.orderModes.includes(orderMode)) return false;

  const startsAt = deal.availability.startsAt ? new Date(deal.availability.startsAt).getTime() : undefined;
  const endsAt = deal.availability.endsAt ? new Date(deal.availability.endsAt).getTime() : undefined;
  if (startsAt !== undefined && (!Number.isFinite(startsAt) || at.getTime() < startsAt)) return false;
  if (endsAt !== undefined && (!Number.isFinite(endsAt) || at.getTime() >= endsAt)) return false;
  const restaurantDay = weekdayIndex[new Intl.DateTimeFormat('en-AU', { weekday: 'short', timeZone: 'Australia/Sydney' }).format(at)];
  if (deal.availability.daysOfWeek?.length && !deal.availability.daysOfWeek.includes(restaurantDay)) return false;
  return true;
}

export function getActiveDeals(at = new Date()) {
  return deals
    .filter((deal) => isDealAvailable(deal, at))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getScheduledDeals(at = new Date()) {
  return deals
    .filter((deal) => deal.status === 'scheduled' && Boolean(deal.availability.startsAt) && new Date(deal.availability.startsAt!).getTime() > at.getTime())
    .sort((a, b) => new Date(a.availability.startsAt!).getTime() - new Date(b.availability.startsAt!).getTime());
}

export function dealSavingsCents(deal: Deal) {
  return Math.max(0, (deal.compareAtPriceCents ?? deal.priceCents) - deal.priceCents);
}
