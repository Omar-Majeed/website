'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getMenuItem } from './catalogue';
import { getDeal, isDealAvailable } from '@/features/deals/catalogue';
import type { CartLine, CartLineInput, DealCartLineInput, FulfillmentMode, MenuCartLine } from './types';

type LegacyMenuCartLine = Omit<MenuCartLine, 'lineType'> & { lineType?: undefined };

type CustomizerState =
  | { type: 'menu-item'; itemId: string; lineId?: string }
  | { type: 'deal'; dealId: string; lineId?: string }
  | null;

type OrderContextValue = {
  lines: CartLine[];
  ready: boolean;
  itemCount: number;
  subtotalCents: number;
  fulfillment: FulfillmentMode;
  cartOpen: boolean;
  customizer: CustomizerState;
  addLine: (input: CartLineInput) => void;
  addDealLine: (input: DealCartLineInput) => void;
  updateLine: (lineId: string, input: CartLineInput) => void;
  updateDealLine: (lineId: string, input: DealCartLineInput) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
  setFulfillment: (mode: FulfillmentMode) => void;
  openCart: () => void;
  closeCart: () => void;
  openCustomizer: (itemId: string, lineId?: string) => void;
  openDealCustomizer: (dealId: string, lineId?: string) => void;
  closeCustomizer: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);
const storageKey = 'philliez-order-cart-v1';

const uniqueId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [fulfillment, setFulfillmentState] = useState<FulfillmentMode>('pickup');
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizer, setCustomizer] = useState<CustomizerState>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as { lines?: Array<CartLine | LegacyMenuCartLine>; fulfillment?: FulfillmentMode };
        if (Array.isArray(parsed.lines)) {
          setLines(parsed.lines.map((line) => (
            line.lineType ? line : { ...line, lineType: 'menu-item' as const }
          )));
        }
        if (parsed.fulfillment === 'pickup' || parsed.fulfillment === 'delivery') {
          setFulfillmentState(parsed.fulfillment);
        }
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(storageKey, JSON.stringify({ lines, fulfillment }));
  }, [fulfillment, hydrated, lines]);

  const addLine = useCallback((input: CartLineInput) => {
    const item = getMenuItem(input.itemId);
    if (!item) return;
    setLines((current) => [...current, { ...input, lineType: 'menu-item', id: uniqueId(), name: item.name, image: item.image }]);
  }, []);

  const addDealLine = useCallback((input: DealCartLineInput) => {
    const deal = getDeal(input.dealId);
    if (!deal || !isDealAvailable(deal)) return;
    setLines((current) => [...current, { ...input, lineType: 'deal', id: uniqueId(), name: deal.title, image: deal.imageUrl }]);
  }, []);

  const updateLine = useCallback((lineId: string, input: CartLineInput) => {
    const item = getMenuItem(input.itemId);
    if (!item) return;
    setLines((current) => current.map((line) => (
      line.id === lineId && line.lineType === 'menu-item' ? { ...input, lineType: 'menu-item', id: lineId, name: item.name, image: item.image } : line
    )));
  }, []);

  const updateDealLine = useCallback((lineId: string, input: DealCartLineInput) => {
    const deal = getDeal(input.dealId);
    if (!deal || !isDealAvailable(deal)) return;
    setLines((current) => current.map((line) => (
      line.id === lineId && line.lineType === 'deal' ? { ...input, lineType: 'deal', id: lineId, name: deal.title, image: deal.imageUrl } : line
    )));
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    if (quantity < 1) {
      setLines((current) => current.filter((line) => line.id !== lineId));
      return;
    }
    setLines((current) => current.map((line) => line.id === lineId ? { ...line, quantity: Math.min(quantity, 20) } : line));
  }, []);

  const removeLine = useCallback((lineId: string) => {
    setLines((current) => current.filter((line) => line.id !== lineId));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const setFulfillment = useCallback((mode: FulfillmentMode) => setFulfillmentState(mode), []);
  const openCart = useCallback(() => { setCustomizer(null); setCartOpen(true); }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openCustomizer = useCallback((itemId: string, lineId?: string) => {
    setCartOpen(false);
    setCustomizer({ type: 'menu-item', itemId, lineId });
  }, []);
  const openDealCustomizer = useCallback((dealId: string, lineId?: string) => {
    setCartOpen(false);
    setCustomizer({ type: 'deal', dealId, lineId });
  }, []);
  const closeCustomizer = useCallback(() => setCustomizer(null), []);

  const itemCount = useMemo(() => lines.reduce((total, line) => total + line.quantity, 0), [lines]);
  const subtotalCents = useMemo(() => lines.reduce((total, line) => {
    const modifiers = line.modifiers.reduce((sum, modifier) => sum + modifier.priceCents, 0);
    return total + (line.unitPriceCents + modifiers) * line.quantity;
  }, 0), [lines]);

  const value = useMemo<OrderContextValue>(() => ({
    lines,
    ready: hydrated,
    itemCount,
    subtotalCents,
    fulfillment,
    cartOpen,
    customizer,
    addLine,
    addDealLine,
    updateLine,
    updateDealLine,
    updateQuantity,
    removeLine,
    clearCart,
    setFulfillment,
    openCart,
    closeCart,
    openCustomizer,
    openDealCustomizer,
    closeCustomizer,
  }), [addDealLine, addLine, cartOpen, clearCart, closeCart, closeCustomizer, customizer, fulfillment, hydrated, itemCount, lines, openCart, openCustomizer, openDealCustomizer, removeLine, setFulfillment, subtotalCents, updateDealLine, updateLine, updateQuantity]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used within OrderProvider');
  return context;
}
