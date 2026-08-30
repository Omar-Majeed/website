export function MobileDock() {
  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <a href="/menu"><span aria-hidden="true">▤</span>Menu</a>
      <a href="/#visit"><span aria-hidden="true">⌖</span>Directions</a>
      <a href="/#order"><span aria-hidden="true">↗︎</span>Order</a>
    </nav>
  );
}
