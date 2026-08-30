import { allMenuItems, type MenuItem } from '@/data/menu';
import type { ModifierGroup, OrderDefinition, OrderVariant } from './types';

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const dollarsToCents = (value: string) => Math.round(Number.parseFloat(value) * 100);

export function parseVariants(price: string): OrderVariant[] {
  return price
    .split('·')
    .map((part) => part.trim())
    .flatMap((part) => {
      const match = part.match(/\$([0-9]+(?:\.[0-9]{1,2})?)/);
      if (!match) return [];

      const leftover = part.replace(match[0], '').trim();
      const label = leftover ? leftover.replace(/^each$/i, 'Each') : 'Standard';
      return [{ id: slugify(label), label, priceCents: dollarsToCents(match[1]) }];
    });
}

function sauceGroup(item: MenuItem): ModifierGroup[] {
  const description = item.description.toLowerCase();
  let labels: string[] = [];

  if (description.includes('philly sauce or mac daddy sauce')) {
    labels = ['Philly Sauce', 'Mac Daddy Sauce'];
  } else if (description.includes('philly sauce or sweet chilli sauce')) {
    labels = ['Philly Sauce', 'Sweet Chilli Sauce'];
  } else if (description.includes('smoky bbq, chilli or philly special')) {
    labels = ['Smoky BBQ', 'Chilli', 'Philly Special'];
  } else if (description.includes('choice of smoky bbq or chilli')) {
    labels = ['Smoky BBQ', 'Chilli'];
  }

  if (!labels.length) return [];
  return [
    {
      id: 'included-sauce',
      label: 'Choose your included sauce',
      required: true,
      options: labels.map((label) => ({ id: slugify(label), label, priceCents: 0 })),
    },
  ];
}

export function getOrderDefinition(item: MenuItem): OrderDefinition {
  const variants = parseVariants(item.price);
  return {
    item,
    orderable: variants.length > 0,
    variants,
    modifierGroups: sauceGroup(item),
  };
}

export function getMenuItem(itemId: string) {
  return allMenuItems.find((item) => item.id === itemId);
}

export function formatMoney(cents: number) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}
