export function DealsTerms() {
  return (
    <section className="deals-terms section" aria-labelledby="deals-terms-title">
      <div className="shell deals-terms__grid">
        <header><p className="eyebrow">Before you claim it</p><h2 className="display" id="deals-terms-title">The small print, made clear.</h2></header>
        <div>
          <details open><summary>When is a deal actually available?<span aria-hidden="true">＋</span></summary><p>Each offer carries its own start time, end time, valid days, location and pickup or delivery eligibility. The server checks those rules again before checkout.</p></details>
          <details><summary>Can deal items be changed?<span aria-hidden="true">＋</span></summary><p>Only the choices and upgrades shown inside that deal can be selected. Substitutions outside its configured groups may change the price or may not be available.</p></details>
          <details><summary>Can multiple offers be combined?<span aria-hidden="true">＋</span></summary><p>Offer stacking and maximum quantities are controlled per deal. The applicable conditions will always appear before an offer is added.</p></details>
          <details><summary>What if a deal changes in the cart?<span aria-hidden="true">＋</span></summary><p>Your cart is revalidated before payment. If a price, option or availability changes, checkout will stop and explain what needs reviewing—nothing is silently charged.</p></details>
        </div>
      </div>
    </section>
  );
}

