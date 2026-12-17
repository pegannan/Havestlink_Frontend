// Shared helpers for showing listings. Built with textContent so
// anything a farmer types is shown as text and never runs as code.

export const FRESH = {
  fresh_harvest: ['Fresh Harvest', 'fresh'],
  sell_soon: ['Sell Soon', 'soon'],
  sold_out: ['Sold Out', 'out'],
};

export const money = (n) =>
  `GH₵${Number(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

// Freshness badge, plus a "running low" badge when stock is low
export function badges(l) {
  const wrap = el('div');
  const [label, cls] = FRESH[l.freshness];
  wrap.append(el('span', `badge ${cls}`, label));
  if (l.stock_level === 'low') {
    wrap.append(el('span', 'badge low', `Only ${l.quantity} ${l.unit} left`));
  }
  return wrap;
}

export function listingCard(l) {
  const a = el('a', `card${l.freshness === 'sold_out' ? ' soldout' : ''}`);
  a.href = `listing.html?id=${l.id}`;
  a.append(
    el('h3', '', l.produce_name + (l.variety ? ` (${l.variety})` : '')),
    el('div', 'price', `${money(l.unit_price)} / ${l.unit}`),
    el('div', 'muted', l.market + (l.region ? `, ${l.region}` : '')),
    el('div', 'muted', `${l.quantity} ${l.unit} available · ${l.seller_name}`),
    badges(l)
  );
  return a;
}