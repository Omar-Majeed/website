import type { MenuItem } from '@/data/menu';

type MenuItemCardProps = {
  item: MenuItem;
  onSelect: (item: MenuItem, trigger: HTMLButtonElement) => void;
};

export function MenuItemCard({ item, onSelect }: MenuItemCardProps) {
  const priceOptions = item.price.split(' · ');

  return (
    <button
      className="menu-item-card"
      type="button"
      onClick={(event) => onSelect(item, event.currentTarget)}
      aria-label={`View ${item.name}`}
      aria-haspopup="dialog"
    >
      <span className="menu-item-card__media">
        <img src={item.image} alt="" loading="lazy" />
        {item.badge && <span className="menu-item-card__badge">{item.badge}</span>}
        <span className="menu-item-card__open" aria-hidden="true">＋</span>
      </span>
      <span className="menu-item-card__body">
        <span className="menu-item-card__heading">
          <strong className="display">{item.name}</strong>
          <b>
            {priceOptions.map((price) => <span key={price}>{price}</span>)}
          </b>
        </span>
        <span className="menu-item-card__description">{item.description}</span>
        <span className="menu-item-card__tags" aria-hidden="true">
          {item.tags.slice(0, 3).map((tag) => <i key={tag}>{tag}</i>)}
        </span>
      </span>
    </button>
  );
}
