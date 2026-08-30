import { business, navLinks } from '@/data/site';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__grid shell">
        <div>
          <img src="/assets/philliez-logo-transparent.png" alt="Philliez" />
          <p>American-inspired comfort food in Chester Hill.</p>
        </div>

        <div>
          <h2>Explore</h2>
          {navLinks.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        </div>

        <div>
          <h2>Visit</h2>
          <p>{business.address}</p>
          <a href={`tel:${business.phone.replaceAll(' ', '')}`}>{business.phone}</a>
          <p>Dine in · Takeaway · Delivery</p>
        </div>

        <div>
          <h2>Stay in the loop</h2>
          <p>Deals, new drops and late-night cravings.</p>
          <form className="footer__form">
            <label htmlFor="footer-email">Email address</label>
            <div>
              <input id="footer-email" type="email" placeholder="you@example.com" />
              <button type="submit" aria-label="Join the Philliez mailing list">→︎</button>
            </div>
          </form>
        </div>
      </div>
      <div className="footer__bottom shell">
        <span>© {new Date().getFullYear()} Philliez</span>
        <span>Menu prices and availability may change.</span>
      </div>
    </footer>
  );
}
