import type { MenuItem } from '@/data/menu';

export type OrderVariant = {
  id: string;
  label: string;
  priceCents: number;
};

export type ModifierOption = {
  id: string;
  label: string;
  priceCents: number;
};

export type ModifierGroup = {
  id: string;
  label: string;
  required: boolean;
  options: ModifierOption[];
};

export type OrderDefinition = {
  item: MenuItem;
  orderable: boolean;
  variants: OrderVariant[];
  modifierGroups: ModifierGroup[];
};

export type CartModifier = {
  groupId: string;
  groupLabel: string;
  optionId: string;
  optionLabel: string;
  priceCents: number;
};

export type CartLineInput = {
  lineType?: 'menu-item';
  itemId: string;
  variantId: string;
  variantLabel: string;
  unitPriceCents: number;
  quantity: number;
  modifiers: CartModifier[];
  notes: string;
};

export type DealCartLineInput = {
  lineType: 'deal';
  dealId: string;
  name: string;
  image: string;
  unitPriceCents: number;
  quantity: number;
  modifiers: CartModifier[];
  notes: string;
};

export type MenuCartLine = CartLineInput & {
  id: string;
  lineType: 'menu-item';
  name: string;
  image: string;
};

export type DealCartLine = DealCartLineInput & { id: string };
export type CartLine = MenuCartLine | DealCartLine;

export type FulfillmentMode = 'pickup' | 'delivery';

export type OrderContact = {
  name: string;
  phone: string;
  email: string;
  address?: string;
  suburb?: string;
  postcode?: string;
  instructions?: string;
};

export type MenuOrderLineRequest = Pick<MenuCartLine, 'lineType' | 'itemId' | 'variantId' | 'quantity' | 'modifiers' | 'notes'>;
export type DealOrderLineRequest = Pick<DealCartLine, 'lineType' | 'dealId' | 'quantity' | 'modifiers' | 'notes'>;

export type OrderRequest = {
  lines: Array<MenuOrderLineRequest | DealOrderLineRequest>;
  fulfillment: {
    mode: FulfillmentMode;
    timing: 'asap' | 'scheduled';
    scheduledFor?: string;
  };
  contact: OrderContact;
};

export type OrderReceipt = {
  orderId: string;
  preview: boolean;
  subtotalCents: number;
  fulfillment: FulfillmentMode;
  timingLabel: string;
  customerName: string;
  lines: CartLine[];
  createdAt: string;
};
