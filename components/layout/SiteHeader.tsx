'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { navLinks } from '@/data/site';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
          <a className="brand" href="/" aria-label="Philliez home">
            <img src="/assets/philliez-logo-transparent.png" alt="Philliez" />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = link.href === pathname;
              return (
              <a className={isActive ? 'is-active' : undefined} href={link.href} aria-current={isActive ? 'page' : undefined} key={link.href}>
                {link.label}
              </a>
              );
            })}
          </nav>

          <a className="button button--primary" href="/#order">
            Order online <span aria-hidden="true">↗︎</span>
          </a>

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
            <a href={link.href} onClick={() => setOpen(false)} key={link.href}>
              <span>0{index + 1}</span>{link.label}
            </a>
          ))}
          <a href="/#order" onClick={() => setOpen(false)}>Order online ↗︎</a>
        </nav>
      </header>
    </>
  );
}
