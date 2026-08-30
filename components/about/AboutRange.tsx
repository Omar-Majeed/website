import { allMenuItems, menuCategories } from '@/data/menu';

export function AboutRange() {
  return (
    <section className="about-range section" aria-labelledby="about-range-title">
      <div className="about-range__rings" aria-hidden="true" />
      <div className="shell about-range__grid">
        <div><p className="eyebrow">More than one signature</p><h2 className="display" id="about-range-title">A whole menu built around the craving.</h2><p>Go classic, go loaded, keep it light or finish sweet. The menu is broad enough for different moods without losing the Philliez character.</p></div>
        <dl><div><dt className="display">{allMenuItems.length}</dt><dd>catalogued choices</dd></div><div><dt className="display">{menuCategories.length}</dt><dd>menu categories</dd></div><div><dt className="display">Late</dt><dd>night opening</dd></div></dl>
      </div>
    </section>
  );
}

