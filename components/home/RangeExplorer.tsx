import { menuRanges } from '@/data/home';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function RangeExplorer() {
  return (
    <section className="ranges section" aria-labelledby="ranges-title">
      <div className="shell">
        <SectionHeading
          eyebrow="The full line-up"
          title="Whatever you're craving"
          copy="Tap a board to jump into that menu range."
        />

        <div className="range-grid">
          {menuRanges.map((range, index) => (
            <a className={`range-card range-card--${(index % 4) + 1}`} href="#menu" key={range.name}>
              <img src={range.image} alt="" loading="lazy" />
              <span className="range-card__shade" />
              <span className="range-card__count">{range.count}</span>
              <strong className="display">{range.name}</strong>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
