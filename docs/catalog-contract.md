# Philliez catalogue, deals and ordering contract

Version: `1.0.0`  
Status: frontend contract ready; backend not connected  
Location: Chester Hill (`chester-hill`)

This document is the hand-off contract between the Philliez frontend and a future catalogue, deals, ordering and payment backend. A backend implementation may use any database or framework, but its public responses must honour these shapes and behaviours.

## Core rules

1. IDs are stable, unique, lowercase slugs and must not change when display names change.
2. Money is always an integer number of Australian cents. Never send prices as formatted strings or floating-point dollars.
3. The backend is the authority for prices, availability, deal eligibility, stock and totals.
4. The browser may send IDs, selections, quantities and notes. It must never be trusted to send the final price.
5. Times are ISO 8601 strings with an explicit offset or `Z`. Restaurant availability is evaluated in `Australia/Sydney`.
6. Images are absolute HTTPS URLs in backend responses. The local development adapter may use `/assets/...` paths.
7. Records use `status`/`available`; they should be unpublished or disabled instead of deleted when referenced by historic orders.
8. Breaking changes require a new API version. Additive optional fields are allowed within v1.

## Shared primitives

```ts
type MoneyCents = number; // integer >= 0
type OrderMode = 'pickup' | 'delivery';
type CatalogueStatus = 'draft' | 'active' | 'paused' | 'archived';

type ApiError = {
  error: {
    code: string;
    message: string;
    field?: string;
    retryable: boolean;
  };
};
```

## Menu catalogue

```ts
type MenuCategory = {
  id: string;
  slug: string;
  name: string;
  navLabel: string;
  eyebrow?: string;
  description: string;
  imageUrl?: string;
  sortOrder: number;
  status: CatalogueStatus;
  updatedAt: string;
};

type MenuVariant = {
  id: string;
  label: string;
  priceCents: MoneyCents;
  compareAtPriceCents?: MoneyCents;
  available: boolean;
  sortOrder: number;
};

type ModifierOption = {
  id: string;
  label: string;
  description?: string;
  imageUrl?: string;
  priceDeltaCents: MoneyCents;
  available: boolean;
  sortOrder: number;
};

type ModifierGroup = {
  id: string;
  label: string;
  helpText?: string;
  minimumSelections: number;
  maximumSelections: number;
  options: ModifierOption[];
  sortOrder: number;
};

type MenuItem = {
  id: string;
  slug: string;
  categoryId: string;
  name: string;
  description: string;
  imageUrl: string;
  badge?: string;
  tags: string[];
  dietaryFlags: string[];
  allergenStatement?: string;
  status: CatalogueStatus;
  available: boolean;
  variants: MenuVariant[];
  modifierGroups: ModifierGroup[];
  sortOrder: number;
  updatedAt: string;
};

type MenuCatalogueResponse = {
  version: string;
  currency: 'AUD';
  locationId: string;
  generatedAt: string;
  categories: MenuCategory[];
  items: MenuItem[];
};
```

The current local menu started from photographed boards, so `data/menu.ts` still contains human-readable price strings. `features/order/catalogue.ts` is the temporary adapter that converts those strings into variants. A backend must return structured `variants` and `modifierGroups`; it must not reproduce the text-parsing behaviour.

## Deals catalogue

The executable frontend definitions live in `features/deals/types.ts`. The backend representation must match them:

```ts
type DealCategory = 'solo' | 'two-person' | 'family' | 'weekday' | 'limited';
type DealStatus = 'draft' | 'scheduled' | 'active' | 'paused' | 'expired';

type DealChoiceOption = {
  id: string;
  label: string;
  itemId?: string;             // references MenuItem.id when applicable
  description?: string;
  imageUrl?: string;
  priceDeltaCents: MoneyCents;
  available: boolean;
};

type DealChoiceGroup = {
  id: string;
  label: string;
  helpText?: string;
  minimumSelections: number;
  maximumSelections: number;
  options: DealChoiceOption[];
};

type Deal = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  badge?: string;
  category: DealCategory;
  status: DealStatus;
  provisional?: boolean;       // preview only; backend must reject purchase
  featured: boolean;
  sortOrder: number;
  priceCents: MoneyCents;
  compareAtPriceCents?: MoneyCents;
  includedSummary: string[];
  choiceGroups: DealChoiceGroup[];
  availability: {
    startsAt?: string;
    endsAt?: string;
    daysOfWeek?: Array<0 | 1 | 2 | 3 | 4 | 5 | 6>; // Sunday = 0
    orderModes: OrderMode[];
    locationIds: string[];
  };
  maximumPerOrder?: number;
  terms: string[];
  updatedAt: string;
};

type DealsResponse = {
  version: string;
  currency: 'AUD';
  locationId: string;
  generatedAt: string;
  deals: Deal[];
};
```

Only non-provisional `active` deals that pass location, date, day and order-mode checks are purchasable. `provisional` deals may be displayed for client review but the order endpoint must reject them until approved. `scheduled` deals may be shown as upcoming but must never be addable. The frontend must not invent offers, savings or countdowns when the API returns an empty list.

## Required endpoints

```text
GET  /api/v1/catalogue?locationId=chester-hill
GET  /api/v1/deals?locationId=chester-hill
POST /api/v1/orders/quote
POST /api/v1/orders
GET  /api/v1/orders/:orderId
POST /api/v1/payments/webhook
```

Catalogue and deal GET responses should support `ETag` or `Last-Modified` caching. Active availability must still be checked when quoting and submitting an order.

## Quote request and response

The quote endpoint is mandatory. It lets the server resolve current prices, deal eligibility, delivery fees and surcharges before payment.

```ts
type MenuOrderLineInput = {
  type: 'menu-item';
  itemId: string;
  variantId: string;
  quantity: number; // 1..20
  modifiers: Array<{ groupId: string; optionIds: string[] }>;
  notes?: string; // max 160 characters
};

type DealOrderLineInput = {
  type: 'deal';
  dealId: string;
  quantity: number;
  selections: Array<{ groupId: string; optionIds: string[] }>;
  notes?: string;
};

type OrderQuoteRequest = {
  locationId: 'chester-hill';
  orderMode: OrderMode;
  requestedFor: 'asap' | string;
  lines: Array<MenuOrderLineInput | DealOrderLineInput>;
  deliveryAddress?: {
    street: string;
    suburb: string;
    postcode: string;
  };
};

type OrderQuoteResponse = {
  quoteId: string;
  expiresAt: string;
  currency: 'AUD';
  normalizedLines: Array<{
    clientLineIndex: number;
    type: 'menu-item' | 'deal';
    referenceId: string;
    name: string;
    quantity: number;
    unitPriceCents: MoneyCents;
    lineTotalCents: MoneyCents;
    selectionLabels: string[];
  }>;
  subtotalCents: MoneyCents;
  deliveryFeeCents: MoneyCents;
  surchargeCents: MoneyCents;
  discountCents: MoneyCents;
  totalCents: MoneyCents;
  warnings: Array<{ code: string; message: string }>;
};
```

If an item, option or deal is unavailable, return HTTP `409` with a useful code such as `ITEM_UNAVAILABLE`, `DEAL_EXPIRED`, `OPTION_UNAVAILABLE` or `PRICE_CHANGED`. Return a refreshed quote where practical.

## Create order

```ts
type CreateOrderRequest = {
  quoteId: string;
  idempotencyKey: string;
  customer: {
    name: string;
    phone: string;
    email: string;
  };
  fulfilment: {
    mode: OrderMode;
    requestedFor: 'asap' | string;
    address?: {
      street: string;
      suburb: string;
      postcode: string;
    };
    instructions?: string;
  };
  paymentReturnUrls: {
    success: string;
    cancel: string;
  };
};

type CreateOrderResponse = {
  orderId: string;
  publicReference: string;
  status: 'awaiting_payment' | 'paid' | 'accepted' | 'rejected';
  payment?: {
    provider: string;
    checkoutUrl: string;
    expiresAt: string;
  };
  totals: OrderQuoteResponse;
};
```

`idempotencyKey` must prevent duplicate orders and charges. A second identical request with the same key returns the original order; a different payload with the same key returns `409 IDEMPOTENCY_CONFLICT`.

## Payment and order-state rules

- The browser never marks an order paid.
- Payment provider webhooks must be signature-verified.
- Webhook processing must be idempotent.
- Kitchen/POS submission happens only after the backend confirms payment, unless the restaurant explicitly supports pay-on-pickup.
- Redirect success is not proof of payment; the confirmation page queries the order endpoint.
- Store provider IDs, quote totals and the exact purchased item/deal snapshot with the order.
- Expected order progression: `awaiting_payment → paid → accepted → preparing → ready → completed`.
- Failure states include `payment_failed`, `rejected`, `cancelled` and `refunded`.

## Frontend repository boundary

Frontend components must read through repository functions rather than fetch arbitrary endpoints directly:

```ts
interface CatalogueRepository {
  getCatalogue(locationId: string): Promise<MenuCatalogueResponse>;
  getItem(itemId: string): Promise<MenuItem | null>;
}

interface DealsRepository {
  getDeals(locationId: string): Promise<DealsResponse>;
  getDeal(dealId: string): Promise<Deal | null>;
}
```

During local development, `data/menu.ts` and `data/deals.ts` implement this boundary. A backend connection replaces the repository implementation, not the page components.

## Migration checklist

1. Implement and test the catalogue and deals endpoints.
2. Map backend image URLs and structured variants/modifiers into the repository.
3. Replace the local repository exports; keep UI component props unchanged.
4. Replace the current `/api/orders` adapter with quote + create-order calls.
5. Add payment-provider checkout creation and verified webhooks.
6. Make confirmation query authoritative order status instead of browser session storage.
7. Test price changes, expired deals, unavailable modifiers, duplicate submissions and provider failure.
8. Enable production ordering only after live provider and POS acceptance tests pass.
