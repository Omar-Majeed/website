'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const minimumVisibleMs = 680;
const navigationLeadMs = 90;

export function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = useState(false);
  const targetPath = useRef<string | null>(null);
  const startedAt = useRef(0);
  const previousPath = useRef(pathname);
  const hideTimer = useRef<number | null>(null);
  const failsafeTimer = useRef<number | null>(null);

  useEffect(() => {
    const clearTimers = () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      if (failsafeTimer.current) window.clearTimeout(failsafeTimer.current);
    };

    const beginTransition = (destination: URL) => {
      clearTimers();
      targetPath.current = destination.pathname;
      startedAt.current = performance.now();
      setActive(true);
      failsafeTimer.current = window.setTimeout(() => {
        targetPath.current = null;
        setActive(false);
      }, 5000);
      window.setTimeout(() => {
        router.push(`${destination.pathname}${destination.search}${destination.hash}`);
      }, navigationLeadMs);
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const origin = event.target;
      if (!(origin instanceof Element)) return;
      const anchor = origin.closest('a');
      if (!anchor || anchor.hasAttribute('download') || anchor.dataset.noTransition === 'true' || anchor.target === '_blank') return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

      event.preventDefault();
      beginTransition(destination);
    };

    document.addEventListener('click', onDocumentClick, true);
    return () => {
      document.removeEventListener('click', onDocumentClick, true);
      clearTimers();
    };
  }, [router]);

  useEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (!pathChanged) return;

    if (!active) {
      startedAt.current = performance.now();
      setActive(true);
    }
    const elapsed = performance.now() - startedAt.current;
    const remaining = Math.max(180, minimumVisibleMs - elapsed);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      targetPath.current = null;
      setActive(false);
    }, remaining);
  }, [active, pathname]);

  return (
    <div className={`page-transition${active ? ' is-active' : ''}`} aria-hidden={!active} aria-live="polite" aria-busy={active}>
      <div className="page-transition__ambient" aria-hidden="true" />
      <div className="page-transition__content" role="status">
        <div className="page-transition__logo" aria-label="Loading the next Philliez page">
          <img className="page-transition__logo-base" src="/assets/philliez-logo-transparent.png" alt="" />
          <img className="page-transition__logo-wave" src="/assets/philliez-logo-transparent.png" alt="" />
        </div>
        <p>Loading the next feed</p>
        <div className="page-transition__track" aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}

