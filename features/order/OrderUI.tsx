'use client';

import { CartDrawer } from './CartDrawer';
import { ItemCustomizer } from './ItemCustomizer';
import { DealCustomizer } from '@/features/deals/DealCustomizer';
import { MobileCartBar } from './MobileCartBar';

export function OrderUI() {
  return (
    <>
      <ItemCustomizer />
      <DealCustomizer />
      <CartDrawer />
      <MobileCartBar />
    </>
  );
}
