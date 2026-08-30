'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { formatMoney } from '@/features/order/catalogue';
import { useOrder } from '@/features/order/CartProvider';
import type { CartModifier, DealCartLine } from '@/features/order/types';
import { getDeal, isDealAvailable } from './catalogue';

export function DealCustomizer() {
  const {
    customizer,
    lines,
    addDealLine,
    updateDealLine,
    closeCustomizer,
    openCart,
  } = useOrder();
  const closeRef = useRef<HTMLButtonElement>(null);
  const deal = customizer?.type === 'deal' ? getDeal(customizer.dealId) : undefined;
  const editingLine = customizer?.type === 'deal' && customizer.lineId
    ? lines.find((line): line is DealCartLine => line.id === customizer.lineId && line.lineType === 'deal')
    : undefined;
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (customizer?.type !== 'deal' || !deal) return;
    const restored: Record<string, string[]> = {};
    editingLine?.modifiers.forEach((modifier) => {
      restored[modifier.groupId] = [...(restored[modifier.groupId] ?? []), modifier.optionId];
    });
    setSelections(restored);
    setQuantity(editingLine?.quantity ?? 1);
    setNotes(editingLine?.notes ?? '');
    setError('');
  }, [customizer, deal, editingLine]);

  useEffect(() => {
    if (customizer?.type !== 'deal') return;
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

  const modifiers = useMemo<CartModifier[]>(() => {
    if (!deal) return [];
    return deal.choiceGroups.flatMap((group) => (
      (selections[group.id] ?? []).flatMap((optionId) => {
        const option = group.options.find((candidate) => candidate.id === optionId);
        return option ? [{
          groupId: group.id,
          groupLabel: group.label,
          optionId: option.id,
          optionLabel: option.label,
          priceCents: option.priceDeltaCents,
        }] : [];
      })
    ));
  }, [deal, selections]);

  if (customizer?.type !== 'deal' || !deal) return null;

  const available = isDealAvailable(deal);
  const unitPriceCents = deal.priceCents + modifiers.reduce((total, modifier) => total + modifier.priceCents, 0);

  const toggleOption = (groupId: string, optionId: string, maximum: number) => {
    setSelections((current) => {
      const selected = current[groupId] ?? [];
      if (maximum === 1) return { ...current, [groupId]: [optionId] };
      if (selected.includes(optionId)) return { ...current, [groupId]: selected.filter((id) => id !== optionId) };
      if (selected.length >= maximum) return current;
      return { ...current, [groupId]: [...selected, optionId] };
    });
    setError('');
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!available) {
      setError('This deal is not currently available.');
      return;
    }
    const incomplete = deal.choiceGroups.find((group) => {
      const count = selections[group.id]?.length ?? 0;
      return count < group.minimumSelections || count > group.maximumSelections;
    });
    if (incomplete) {
      setError(`Please complete “${incomplete.label}”.`);
      return;
    }

    const input = {
      lineType: 'deal' as const,
      dealId: deal.id,
      name: deal.title,
      image: deal.imageUrl,
      unitPriceCents: deal.priceCents,
      quantity,
      modifiers,
      notes: notes.trim(),
    };
    if (customizer.lineId) updateDealLine(customizer.lineId, input);
    else addDealLine(input);
    closeCustomizer();
    window.setTimeout(openCart, 0);
  };

  return (
    <div className="menu-dialog order-customizer deal-customizer" role="dialog" aria-modal="true" aria-labelledby="deal-customizer-title" onMouseDown={(event) => { if (event.target === event.currentTarget) closeCustomizer(); }}>
      <div className="menu-dialog__panel">
        <button className="menu-dialog__close" type="button" onClick={closeCustomizer} ref={closeRef} aria-label="Close deal customiser">×</button>
        <div className="menu-dialog__media">
          <img src={deal.imageUrl} alt={deal.title} />
          {deal.badge && <span>{deal.badge}</span>}
        </div>
        <form className="menu-dialog__content order-customizer__form" onSubmit={submit}>
          <p>Build your deal</p>
          <h2 className="display" id="deal-customizer-title">{deal.title}</h2>
          <strong className="menu-dialog__price">{formatMoney(deal.priceCents)}</strong>
          <p className="menu-dialog__description">{deal.description}</p>
          {deal.provisional && <aside><span aria-hidden="true">!</span> Concept deal for client review. Checkout will not submit it until Philliez approves the offer.</aside>}

          {deal.choiceGroups.map((group) => (
            <fieldset className="order-options" key={group.id}>
              <legend>{group.label}<span>{group.minimumSelections === group.maximumSelections ? `Choose ${group.minimumSelections}` : `${group.minimumSelections}–${group.maximumSelections}`}</span></legend>
              {group.helpText && <p className="deal-customizer__help">{group.helpText}</p>}
              <div>
                {group.options.map((option) => {
                  const selected = selections[group.id]?.includes(option.id) ?? false;
                  return (
                    <label className={selected ? 'is-selected' : ''} key={option.id} aria-disabled={!option.available}>
                      <input
                        type={group.maximumSelections === 1 ? 'radio' : 'checkbox'}
                        name={group.id}
                        checked={selected}
                        disabled={!option.available}
                        onChange={() => toggleOption(group.id, option.id, group.maximumSelections)}
                      />
                      <span>{option.label}</span>
                      {option.priceDeltaCents > 0 && <b>+{formatMoney(option.priceDeltaCents)}</b>}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <label className="order-notes">
            <span>Special instructions <small>Optional</small></span>
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={160} placeholder="Sauce on the side…" />
            <small>{notes.length}/160</small>
          </label>

          <div className="order-customizer__footer">
            <div className="quantity-control" aria-label="Deal quantity">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease deal quantity">−</button>
              <strong>{quantity}</strong>
              <button type="button" onClick={() => setQuantity((value) => Math.min(deal.maximumPerOrder ?? 20, value + 1))} aria-label="Increase deal quantity">＋</button>
            </div>
            <button className="button button--primary" type="submit" disabled={!available}>
              {available ? `${customizer.lineId ? 'Update deal' : 'Add deal'} · ${formatMoney(unitPriceCents * quantity)}` : 'Currently unavailable'}
            </button>
          </div>
          {error && <p className="order-error" role="alert">{error}</p>}
        </form>
      </div>
    </div>
  );
}
