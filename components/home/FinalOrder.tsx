export function FinalOrder() {
  return (
    <section className="final-order section" id="order" aria-labelledby="order-title">
      <div className="final-order__burst" aria-hidden="true" />
      <div className="shell final-order__content">
        <span className="final-order__stamp">Made for serious cravings</span>
        <h2 className="display" id="order-title">Ready to get phillin'?</h2>
        <p>Build your next cheesesteak, burger or loaded-fries feed.</p>
        <div>
          <a className="button final-order__button" href="https://www.ubereats.com/au/store/philliez-chester-hill/2-izWMt8WVKqLqY7ojiRoQ" target="_blank" rel="noreferrer">
            Order delivery ↗︎
          </a>
          <a className="button final-order__button final-order__button--dark" href="#menu">
            View the menu ↓︎
          </a>
        </div>
      </div>
    </section>
  );
}
