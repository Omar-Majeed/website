import { NextResponse } from 'next/server';
import { getMenuItem, getOrderDefinition } from '@/features/order/catalogue';
import { getDeal, isDealAvailable } from '@/features/deals/catalogue';
import type { CartLine, OrderRequest, OrderReceipt } from '@/features/order/types';

type IncomingOrder = Partial<OrderRequest>;

const clean = (value: unknown, maxLength: number) => typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

export async function POST(request: Request) {
  let body: IncomingOrder;
  try {
    body = await request.json() as IncomingOrder;
  } catch {
    return NextResponse.json({ error: 'The order could not be read.' }, { status: 400 });
  }

  if (!Array.isArray(body.lines) || !body.lines.length || body.lines.length > 40) {
    return NextResponse.json({ error: 'Your cart is empty or contains too many lines.' }, { status: 400 });
  }

  const mode = body.fulfillment?.mode;
  if (mode !== 'pickup' && mode !== 'delivery') {
    return NextResponse.json({ error: 'Choose pickup or delivery.' }, { status: 400 });
  }

  const name = clean(body.contact?.name, 80);
  const phone = clean(body.contact?.phone, 30);
  const email = clean(body.contact?.email, 120);
  if (!name || !phone || !email) {
    return NextResponse.json({ error: 'Name, phone and email are required.' }, { status: 400 });
  }
  if (!/^\S+@\S+\.\S+$/.test(email) || !/^[+()\d\s-]{8,30}$/.test(phone)) {
    return NextResponse.json({ error: 'Enter a valid phone number and email address.' }, { status: 400 });
  }
  if (mode === 'delivery' && (!clean(body.contact?.address, 140) || !clean(body.contact?.postcode, 8))) {
    return NextResponse.json({ error: 'A delivery address and postcode are required.' }, { status: 400 });
  }

  const normalizedLines: CartLine[] = [];
  for (const [index, incoming] of body.lines.entries()) {
    const quantity = Number(incoming.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return NextResponse.json({ error: 'One of the selected quantities is invalid.' }, { status: 400 });
    }

    if (incoming.lineType === 'deal') {
      const deal = getDeal(clean(incoming.dealId, 80));
      if (!deal || !isDealAvailable(deal, new Date(), mode)) {
        return NextResponse.json({ error: 'One of the selected deals is no longer available.' }, { status: 409 });
      }
      if (deal.provisional) {
        return NextResponse.json({ error: `${deal.title} is a concept offer awaiting restaurant approval and cannot be purchased yet.` }, { status: 409 });
      }
      if (deal.maximumPerOrder && quantity > deal.maximumPerOrder) {
        return NextResponse.json({ error: `${deal.title} is limited to ${deal.maximumPerOrder} per order.` }, { status: 400 });
      }

      const requestedModifiers = Array.isArray(incoming.modifiers) ? incoming.modifiers : [];
      const modifiers = deal.choiceGroups.flatMap((group) => {
        const requestedForGroup = requestedModifiers.filter((modifier, modifierIndex, all) => (
          modifier.groupId === group.id
          && all.findIndex((candidate) => candidate.groupId === modifier.groupId && candidate.optionId === modifier.optionId) === modifierIndex
        ));
        return requestedForGroup.flatMap((requested) => {
          const option = group.options.find((candidate) => candidate.id === requested.optionId && candidate.available);
          return option ? [{
            groupId: group.id,
            groupLabel: group.label,
            optionId: option.id,
            optionLabel: option.label,
            priceCents: option.priceDeltaCents,
          }] : [];
        });
      });
      const incomplete = deal.choiceGroups.find((group) => {
        const count = modifiers.filter((modifier) => modifier.groupId === group.id).length;
        return count < group.minimumSelections || count > group.maximumSelections;
      });
      if (incomplete) {
        return NextResponse.json({ error: `Complete ${incomplete.label.toLowerCase()} for ${deal.title}.` }, { status: 400 });
      }

      normalizedLines.push({
        id: `server-${index + 1}`,
        lineType: 'deal',
        dealId: deal.id,
        name: deal.title,
        image: deal.imageUrl,
        unitPriceCents: deal.priceCents,
        quantity,
        modifiers,
        notes: clean(incoming.notes, 160),
      });
      continue;
    }

    const item = getMenuItem(clean(incoming.itemId, 80));
    if (!item) return NextResponse.json({ error: 'One of the selected menu items is unavailable.' }, { status: 400 });
    const definition = getOrderDefinition(item);
    const variant = definition.variants.find((option) => option.id === clean(incoming.variantId, 80));
    if (!definition.orderable || !variant) {
      return NextResponse.json({ error: `${item.name} needs to be selected again.` }, { status: 400 });
    }
    const selectedModifiers = Array.isArray(incoming.modifiers) ? incoming.modifiers : [];
    const modifiers = definition.modifierGroups.flatMap((group) => {
      const requested = selectedModifiers.find((modifier) => modifier.groupId === group.id);
      const option = group.options.find((choice) => choice.id === requested?.optionId);
      return option ? [{
        groupId: group.id,
        groupLabel: group.label,
        optionId: option.id,
        optionLabel: option.label,
        priceCents: option.priceCents,
      }] : [];
    });
    const missing = definition.modifierGroups.find((group) => group.required && !modifiers.some((modifier) => modifier.groupId === group.id));
    if (missing) return NextResponse.json({ error: `Choose ${missing.label.toLowerCase()} for ${item.name}.` }, { status: 400 });

    normalizedLines.push({
      id: `server-${index + 1}`,
      lineType: 'menu-item',
      itemId: item.id,
      name: item.name,
      image: item.image,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPriceCents: variant.priceCents,
      quantity,
      modifiers,
      notes: clean(incoming.notes, 160),
    });
  }

  const timing = body.fulfillment?.timing;
  let timingLabel = 'As soon as possible';
  if (timing === 'scheduled') {
    const scheduledDate = new Date(clean(body.fulfillment?.scheduledFor, 40));
    const latestAllowed = Date.now() + 30 * 24 * 60 * 60 * 1000;
    if (!Number.isFinite(scheduledDate.getTime()) || scheduledDate.getTime() <= Date.now() || scheduledDate.getTime() > latestAllowed) {
      return NextResponse.json({ error: 'Choose a valid order time within the next 30 days.' }, { status: 400 });
    }
    timingLabel = scheduledDate.toLocaleString('en-AU', { dateStyle: 'medium', timeStyle: 'short' });
  } else if (timing !== 'asap') {
    return NextResponse.json({ error: 'Choose an order time.' }, { status: 400 });
  }

  const subtotalCents = normalizedLines.reduce((total, line) => (
    total + (line.unitPriceCents + line.modifiers.reduce((sum, modifier) => sum + modifier.priceCents, 0)) * line.quantity
  ), 0);
  const orderId = `PH-${new Date().toISOString().slice(2, 10).replaceAll('-', '')}-${crypto.randomUUID().slice(0, 5).toUpperCase()}`;
  const receipt: OrderReceipt = {
    orderId,
    preview: !process.env.ORDER_PROVIDER_URL,
    subtotalCents,
    fulfillment: mode,
    timingLabel,
    customerName: name,
    lines: normalizedLines,
    createdAt: new Date().toISOString(),
  };

  if (process.env.ORDER_PROVIDER_URL) {
    let providerResponse: Response;
    try {
      providerResponse = await fetch(process.env.ORDER_PROVIDER_URL, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...(process.env.ORDER_PROVIDER_TOKEN ? { authorization: `Bearer ${process.env.ORDER_PROVIDER_TOKEN}` } : {}),
        },
        body: JSON.stringify({
          orderId,
          subtotalCents,
          lines: normalizedLines,
          fulfillment: body.fulfillment,
          contact: {
            name,
            phone,
            email,
            address: clean(body.contact?.address, 140),
            suburb: clean(body.contact?.suburb, 80),
            postcode: clean(body.contact?.postcode, 8),
            instructions: clean(body.contact?.instructions, 300),
          },
        }),
        cache: 'no-store',
        signal: AbortSignal.timeout(12_000),
      });
    } catch {
      return NextResponse.json({ error: 'The restaurant ordering connection is unavailable. Your cart is safe and nothing has been charged.' }, { status: 502 });
    }

    if (!providerResponse.ok) {
      return NextResponse.json({ error: 'The restaurant ordering connection did not accept this order. Nothing has been charged.' }, { status: 502 });
    }
    const providerResult = await providerResponse.json().catch(() => ({})) as { checkoutUrl?: string; orderId?: string };
    return NextResponse.json({ receipt: { ...receipt, preview: false, orderId: providerResult.orderId ?? orderId }, checkoutUrl: providerResult.checkoutUrl });
  }

  if (process.env.NODE_ENV === 'production' && process.env.ORDERING_PREVIEW !== 'true') {
    return NextResponse.json({ error: 'Online payment is not connected yet. Your cart is safe and nothing has been charged.', code: 'ORDER_PROVIDER_NOT_CONFIGURED' }, { status: 503 });
  }

  return NextResponse.json({ receipt });
}
