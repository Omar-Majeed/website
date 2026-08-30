const formula = [
  { number: '01', eyebrow: 'The original', title: 'Cheesesteaks', copy: 'Grilled fillings, melted cheese, loaded rolls and the signature Philly finish.', image: '/assets/menu-items/philly-cheese-steak.jpg' },
  { number: '02', eyebrow: 'Stack it', title: 'Burgers', copy: 'Classic, signature and premium builds ranging from straight-up to fully loaded.', image: '/assets/menu-items/triple-bypass.jpg' },
  { number: '03', eyebrow: 'Go all in', title: 'Loaded sides', copy: 'Fries, platters, chicken ribs and shareable sides that refuse to stay in the background.', image: '/assets/menu-items/pulled-beef-n-gravy-fries.jpg' },
  { number: '04', eyebrow: 'Finish it', title: 'Signature sauce', copy: 'Philly Sauce, Mac Daddy and the wider sauce line-up turn the same craving into a different order.', image: '/assets/menu-items/signature-sauces.jpg' },
];

export function AboutFormula() {
  return (
    <section className="about-formula section" aria-labelledby="about-formula-title">
      <div className="shell">
        <header className="about-formula__heading"><div><p className="eyebrow">The Philliez formula</p><h2 className="display" id="about-formula-title">Four ways to make it hit.</h2></div><p>Different categories, one consistent attitude: generous, customisable and never shy on flavour.</p></header>
        <div className="about-formula__grid">
          {formula.map((step) => <article key={step.number}><div className="about-formula__media"><img src={step.image} alt="" /><span>{step.number}</span></div><div><p>{step.eyebrow}</p><h3 className="display">{step.title}</h3><span>{step.copy}</span></div></article>)}
        </div>
      </div>
    </section>
  );
}

