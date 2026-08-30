export function MenuNotes() {
  return (
    <section className="menu-notes section" aria-labelledby="menu-notes-title">
      <div className="shell">
        <header>
          <p className="eyebrow">Before you order</p>
          <h2 className="display" id="menu-notes-title">The useful stuff</h2>
        </header>
        <div className="menu-notes__grid">
          <article>
            <span aria-hidden="true">⚠︎</span>
            <h3>Bring the heat</h3>
            <p>Philly Sauce and the chicken marinade are marked spicy on the supplied menu.</p>
          </article>
          <article>
            <span aria-hidden="true">◎</span>
            <h3>Ask about allergens</h3>
            <p>Speak with the restaurant before ordering if you have an allergy or dietary requirement.</p>
          </article>
          <article>
            <span aria-hidden="true">$</span>
            <h3>Prices may move</h3>
            <p>Availability and prices may change, and delivery-platform pricing can differ.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
