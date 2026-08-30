export type DealCategory = 'solo' | 'two-person' | 'family' | 'weekday' | 'limited';
export type DealStatus = 'draft' | 'scheduled' | 'active' | 'paused' | 'expired';
export type DealOrderMode = 'pickup' | 'delivery';

export type DealChoiceOption = {
  id: string;
  label: string;
  itemId?: string;
  description?: string;
  image?: string;
  priceDeltaCents: number;
  available: boolean;
};

export type DealChoiceGroup = {
  id: string;
  label: string;
  helpText?: string;
  minimumSelections: number;
  maximumSelections: number;
  options: DealChoiceOption[];
};

export type DealAvailability = {
  startsAt?: string;
  endsAt?: string;
  daysOfWeek?: Array<0 | 1 | 2 | 3 | 4 | 5 | 6>;
  orderModes: DealOrderMode[];
  locationIds: string[];
};

export type Deal = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  badge?: string;
  category: DealCategory;
  status: DealStatus;
  provisional?: boolean;
  featured: boolean;
  sortOrder: number;
  priceCents: number;
  compareAtPriceCents?: number;
  includedSummary: string[];
  choiceGroups: DealChoiceGroup[];
  availability: DealAvailability;
  maximumPerOrder?: number;
  terms: string[];
  updatedAt: string;
};

export type DealSelection = {
  groupId: string;
  groupLabel: string;
  optionId: string;
  optionLabel: string;
  itemId?: string;
  priceDeltaCents: number;
};
