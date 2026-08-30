'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { menuCategories, menuFilters, type MenuItem, type MenuTag } from '@/data/menu';
import { MenuItemCard } from './MenuItemCard';
import { MenuItemDialog } from './MenuItemDialog';

export function MenuExplorer() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | MenuTag>('all');
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const categoryScroller = useRef<HTMLDivElement | null>(null);
  const categoryButtons = useRef(new Map<string, HTMLButtonElement>());

  const closeItem = useCallback(() => {
    setSelectedItem(null);
    window.requestAnimationFrame(() => lastTrigger.current?.focus());
  }, []);

  const visibleCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return menuCategories
      .map((category) => ({
        ...category,
        items: category.items.filter((menuItem) => {
          const matchesFilter = filter === 'all' || menuItem.tags.includes(filter);
          const matchesQuery = !normalizedQuery || `${menuItem.name} ${menuItem.description}`.toLowerCase().includes(normalizedQuery);
          return matchesFilter && matchesQuery;
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [filter, query]);

  const visibleItemCount = visibleCategories.reduce((count, category) => count + category.items.length, 0);

  useEffect(() => {
    const sections = visibleCategories
      .map((category) => document.getElementById(`menu-${category.id}`))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveCategory(visible.target.id.replace('menu-', ''));
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.1, 0.3] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [visibleCategories]);

  useEffect(() => {
    const scroller = categoryScroller.current;
    const activeButton = categoryButtons.current.get(activeCategory);
    if (!scroller || !activeButton) return;

    const scrollerBounds = scroller.getBoundingClientRect();
    const buttonBounds = activeButton.getBoundingClientRect();
    const edgePadding = 12;
    const isOutsideView =
      buttonBounds.left < scrollerBounds.left + edgePadding ||
      buttonBounds.right > scrollerBounds.right - edgePadding;

    if (!isOutsideView) return;

    scroller.scrollTo({
      left: activeButton.offsetLeft - (scroller.clientWidth - activeButton.offsetWidth) / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }, [activeCategory]);

  const jumpToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    document.getElementById(`menu-${categoryId}`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const selectItem = (menuItem: MenuItem, trigger: HTMLButtonElement) => {
    lastTrigger.current = trigger;
    setSelectedItem(menuItem);
  };

  return (
    <section className="menu-explorer" id="browse-menu" aria-labelledby="browse-menu-title">
      <div className="menu-tools">
        <div className="shell menu-tools__inner">
          <div className="menu-tools__title">
            <p>Find your feed</p>
            <h2 className="display" id="browse-menu-title">Browse the board</h2>
          </div>
          <label className="menu-search">
            <span className="sr-only">Search the Philliez menu</span>
            <i aria-hidden="true">⌕</i>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Juicy Lucy, fries, chicken…"
            />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear menu search">×</button>}
          </label>
        </div>

        <div className="shell menu-filters" aria-label="Filter menu by craving">
          {menuFilters.map((option) => (
            <button
              type="button"
              className={filter === option.value ? 'is-active' : ''}
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              key={option.value}
            >
              {option.label}
            </button>
          ))}
        </div>

      </div>

      <nav className="menu-category-nav" aria-label="Menu categories">
        <div className="shell" ref={categoryScroller}>
          {menuCategories.map((category, index) => {
            const hasResults = visibleCategories.some((visible) => visible.id === category.id);
            return (
              <button
                type="button"
                className={activeCategory === category.id ? 'is-active' : ''}
                aria-current={activeCategory === category.id ? 'true' : undefined}
                disabled={!hasResults}
                onClick={() => jumpToCategory(category.id)}
                ref={(button) => {
                  if (button) categoryButtons.current.set(category.id, button);
                  else categoryButtons.current.delete(category.id);
                }}
                key={category.id}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>{category.navLabel}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="menu-results shell" aria-live="polite">
        <p><strong>{visibleItemCount}</strong> items showing</p>
        {(query || filter !== 'all') && (
          <button type="button" onClick={() => { setQuery(''); setFilter('all'); }}>Reset search & filters</button>
        )}
      </div>

      {visibleCategories.length ? (
        <div className="menu-catalogue">
          {visibleCategories.map((category, categoryIndex) => (
            <section
              className={`menu-category menu-category--${category.accent}`}
              id={`menu-${category.id}`}
              aria-labelledby={`menu-${category.id}-title`}
              key={category.id}
            >
              <div className="shell">
                <header className="menu-category__heading">
                  <div>
                    <p><span>{String(categoryIndex + 1).padStart(2, '0')}</span>{category.eyebrow}</p>
                    <h2 className="display" id={`menu-${category.id}-title`}>{category.title}</h2>
                  </div>
                  <p>{category.description}</p>
                </header>

                <div className="menu-item-grid">
                  {category.items.map((menuItem) => (
                    <MenuItemCard item={menuItem} onSelect={selectItem} key={menuItem.id} />
                  ))}
                </div>

                {category.note && <aside className="menu-category__note"><span>Good to know</span>{category.note}</aside>}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="menu-empty shell">
          <span className="display">No bites found</span>
          <p>Try another craving or clear the search to bring the whole board back.</p>
          <button className="button button--primary" type="button" onClick={() => { setQuery(''); setFilter('all'); }}>Show the full menu</button>
        </div>
      )}

      {selectedItem && <MenuItemDialog item={selectedItem} onClose={closeItem} />}
    </section>
  );
}
