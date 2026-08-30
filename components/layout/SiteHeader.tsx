'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks } from '@/data/site';
import { formatMoney } from '@/features/order/catalogue';
import { useOrder } from '@/features/order/CartProvider';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { itemCount, subtotalCents, openCart } = useOrder();

  return (
    <>
      <div className="announcement" aria-label="Restaurant highlights">
        <div className="announcement__track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1}>
              <span>⚠︎ Caution: Philly Sauce is spicy</span>
              <span>Open late in Chester Hill</span>
              <span>Dine in · takeaway · delivery</span>
            </div>
          ))}
        </div>
      </div>

      <header className="site-header">
        <div className="site-header__inner shell">
          <Link className="brand" href="/" aria-label="Philliez home">
            <img src="/assets/philliez-logo-transparent.png" alt="Philliez" />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = link.href === pathname;
              return (
              <Link className={isActive ? 'is-active' : undefined} href={link.href} aria-current={isActive ? 'page' : undefined} key={link.href}>
                {link.label}
              </Link>
              );
            })}
          </nav>

          <button className="button button--primary header-cart" type="button" onClick={openCart} aria-label={`Open order cart with ${itemCount} items`}>
            {itemCount ? <>Cart <span>{itemCount} · {formatMoney(subtotalCents)}</span></> : <>Start order <span aria-hidden="true">＋</span></>}
          </button>

          <button
            className="mobile-menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            Menu <span aria-hidden="true">{open ? '×' : '☰︎'}</span>
          </button>
        </div>

        <nav className={`mobile-menu${open ? ' is-open' : ''}`} id="mobile-menu" aria-label="Mobile navigation">
          {navLinks.map((link, index) => (
            <Link href={link.href} onClick={() => setOpen(false)} key={link.href}>
              <span>0{index + 1}</span>{link.label}
            </Link>
          ))}
          <button type="button" className="mobile-menu__order" onClick={() => { setOpen(false); openCart(); }}>
            {itemCount ? `View order · ${formatMoney(subtotalCents)}` : 'Start an order'}
          </button>
        </nav>
      </header>
    </>
  );
}
