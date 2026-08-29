import { menuCategories } from '@/data/site';

export function MenuMarquee() {
  const items = [...menuCategories, ...menuCategories];

  return (
    <div className="menu-marquee" id="menu" aria-label="Menu categories">
      <div className="menu-marquee__track display">
        {items.map((category, index) => (
          <span key={`${category}-${index}`}>
            {category} <b aria-hidden="true">✦︎</b>
          </span>
        ))}
      </div>
    </div>
  );
}
