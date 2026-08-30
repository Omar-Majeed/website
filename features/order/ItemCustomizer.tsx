'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { formatMoney, getMenuItem, getOrderDefinition } from './catalogue';
import { useOrder } from './CartProvider';
import type { CartModifier, MenuCartLine } from './types';

export function ItemCustomizer() {
  const { customizer, lines, addLine, updateLine, closeCustomizer, openCart } = useOrder();
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = customizer?.type === 'menu-item' ? getMenuItem(customizer.itemId) : undefined;
  const definition = useMemo(() => item ? getOrderDefinition(item) : null, [item]);
  const editingLine = customizer?.type === 'menu-item' && customizer.lineId
    ? lines.find((line): line is MenuCartLine => line.id === customizer.lineId && line.lineType === 'menu-item')
    : undefined;
  const [variantId, setVariantId] = useState('');
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!definition || customizer?.type !== 'menu-item') return;
    setVariantId(editingLine?.variantId ?? definition.variants[0]?.id ?? '');
    setSelections(Object.fromEntries(editingLine?.modifiers.map((modifier) => [modifier.groupId, modifier.optionId]) ?? []));
    setQuantity(editingLine?.quantity ?? 1);
    setNotes(editingLine?.notes ?? '');
    setError('');
  }, [customizer, definition, editingLine]);

  useEffect(() => {
    if (!customizer) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCustomizer();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    window.requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [closeCustomizer, customizer]);

  if (customizer?.type !== 'menu-item' || !item || !definition) return null;

  const variant = definition.variants.find((option) => option.id === variantId);
  const modifiers: CartModifier[] = definition.modifierGroups.flatMap((group) => {
    const option = group.options.find((choice) => choice.id === selections[group.id]);
    return option ? [{
      groupId: group.id,
      groupLabel: group.label,
      optionId: option.id,
      optionLabel: option.label,
      priceCents: option.priceCents,
    }] : [];
  });
  const unitPrice = (variant?.priceCents ?? 0) + modifiers.reduce((sum, modifier) => sum + modifier.priceCents, 0);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!variant) {
      setError('Choose a size before adding this item.');
      return;
    }
    const missingGroup = definition.modifierGroups.find((group) => group.required && !selections[group.id]);
    if (missingGroup) {
      setError(`Please complete “${missingGroup.label}”.`);
      return;
    }

    const input = {
      itemId: item.id,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPriceCents: variant.priceCents,
      quantity,
      modifiers,
      notes: notes.trim(),
    };
    if (customizer.lineId) updateLine(customizer.lineId, input);
    else addLine(input);
    closeCustomizer();
    window.setTimeout(openCart, 0);
  };

  return (
    <div
      className="menu-dialog order-customizer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-customizer-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeCustomizer();
      }}
    >
      <div className="menu-dialog__panel">
        <button className="menu-dialog__close" type="button" onClick={closeCustomizer} ref={closeRef} aria-label="Close item customiser">×</button>
        <div className="menu-dialog__media">
          <img src={item.image} alt={`${item.name} from Philliez`} />
          {item.badge && <span>{item.badge}</span>}
        </div>
        <form className="menu-dialog__content order-customizer__form" onSubmit={submit}>
          <p>Build your order</p>
          <h2 className="display" id="order-customizer-title">{item.name}</h2>
          <p className="menu-dialog__description">{item.description}</p>

          {!definition.orderable ? (
            <div className="order-customizer__unavailable">
              <strong>Custom build required</strong>
              <p>This item uses the price of the burger you choose. Select that burger from the menu and add your lettuce-wrap request in its instructions.</p>
              <button className="button button--primary" type="button" onClick={closeCustomizer}>Choose another item</button>
            </div>
          ) : (
            <>
              {definition.variants.length > 1 && (
                <fieldset className="order-options">
                  <legend>Choose a size</legend>
                  <div>
                    {definition.variants.map((option) => (
                      <label className={variantId === option.id ? 'is-selected' : ''} key={option.id}>
                        <input type="radio" name="variant" value={option.id} checked={variantId === option.id} onChange={() => setVariantId(option.id)} />
                        <span>{option.label}</span><b>{formatMoney(option.priceCents)}</b>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {definition.modifierGroups.map((group) => (
                <fieldset className="order-options" key={group.id}>
                  <legend>{group.label}{group.required && <span>Required</span>}</legend>
                  <div>
                    {group.options.map((option) => (
                      <label className={selections[group.id] === option.id ? 'is-selected' : ''} key={option.id}>
                        <input
                          type="radio"
                          name={group.id}
                          value={option.id}
                          checked={selections[group.id] === option.id}
                          onChange={() => { setSelections((current) => ({ ...current, [group.id]: option.id })); setError(''); }}
                        />
                        <span>{option.label}</span>{option.priceCents > 0 && <b>+{formatMoney(option.priceCents)}</b>}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}

              <label className="order-notes">
                <span>Special instructions <small>Optional</small></span>
                <textarea value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={160} placeholder="No onions, sauce on the side…" />
                <small>{notes.length}/160</small>
              </label>

              <div className="order-customizer__footer">
                <div className="quantity-control" aria-label="Quantity">
                  <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">−</button>
                  <strong>{quantity}</strong>
                  <button type="button" onClick={() => setQuantity((value) => Math.min(20, value + 1))} aria-label="Increase quantity">＋</button>
                </div>
                <button className="button button--primary" type="submit">
                  {customizer.lineId ? 'Update order' : 'Add to order'} · {formatMoney(unitPrice * quantity)}
                </button>
              </div>
              {error && <p className="order-error" role="alert">{error}</p>}
            </>
          )}
        </form>
      </div>
    </div>
  );
}
