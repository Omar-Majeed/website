'use client';

import { useEffect, useRef } from 'react';
import type { MenuItem } from '@/data/menu';

type MenuItemDialogProps = {
  item: MenuItem;
  onClose: () => void;
};

const orderUrl = 'https://www.ubereats.com/au/store/philliez-chester-hill/2-izWMt8WVKqLqY7ojiRoQ';

export function MenuItemDialog({ item, onClose }: MenuItemDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="menu-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-dialog-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="menu-dialog__panel">
        <button className="menu-dialog__close" type="button" onClick={onClose} ref={closeRef} aria-label="Close item details">
          ×
        </button>
        <div className="menu-dialog__media">
          <img src={item.image} alt={`${item.name} from Philliez`} />
          {item.badge && <span>{item.badge}</span>}
        </div>
        <div className="menu-dialog__content">
          <p>Philliez menu</p>
          <h2 className="display" id="menu-dialog-title">{item.name}</h2>
          <strong className="menu-dialog__price">{item.price}</strong>
          <p className="menu-dialog__description">{item.description}</p>
          <div className="menu-dialog__tags">
            {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          {item.tags.includes('spicy') && (
            <aside><span aria-hidden="true">⚠︎</span> Philly Sauce and the chicken marinade are marked spicy.</aside>
          )}
          <a className="button button--primary" href={orderUrl} target="_blank" rel="noreferrer">
            Order on Uber Eats <span aria-hidden="true">↗︎</span>
          </a>
        </div>
      </div>
    </div>
  );
}
