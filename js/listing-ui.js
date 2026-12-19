// Shared helpers for showing listings. Built with textContent so
// anything a farmer types is shown as text and never runs as code.
import { getUser } from './auth.js';

export const FRESH = {
  fresh_harvest: ['Fresh Harvest', 'fresh'],
  sell_soon: ['Sell Soon', 'soon'],
  sold_out: ['Sold Out', 'out'],
};

// Inquiry status labels, reusing the badge colours above
export const STATUS = {
  pending: ['Pending', 'soon'],
  accepted: ['Accepted', 'fresh'],
  declined: ['Declined', 'out'],
};

export const money = (n) =>
  `GH₵${Number(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const when = (t) =>
  new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

export function icon(name) {
  const i = el('i', `fa-solid ${name}`);
  i.setAttribute('aria-hidden', 'true');
  return i;
}

export function statusBadge(status) {
  const [label, cls] = STATUS[status];
  return el('span', `badge ${cls}`, label);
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

// ----- Pieces of the listing card -----

// "<pin> Makola, Greater Accra"
export function placeLine(l) {
  const line = el('div', 'muted place');
  line.append(icon('fa-location-dot'), l.market + (l.region ? `, ${l.region}` : ''));
  return line;
}

// How much of the starting stock is left: a line of text and a coloured bar
export function stockMeter(l) {
  const percent = l.initial_quantity > 0
    ? Math.min(100, Math.round((l.quantity / l.initial_quantity) * 100))
    : 0;

  const text = el('div', 'stock-line');
  text.append(
    el('span', '', `${l.quantity} of ${l.initial_quantity} ${l.unit} left`),
    el('strong', '', `${percent}%`)
  );
  const bar = el('div', 'bar');
  const fill = el('div', `fill${percent <= 20 ? ' low' : percent <= 40 ? ' mid' : ''}`);
  fill.style.width = `${percent}%`;
  bar.append(fill);

  const meter = el('div');
  meter.append(text, bar);
  return meter;
}

// Freshness tag (which also says Sold Out) and a low-stock tag
export function tagRow(l) {
  const row = el('div');
  const [label, cls] = FRESH[l.freshness];
  row.append(el('span', `badge ${cls}`, label));
  if (l.stock_level === 'low') row.append(el('span', 'badge low', 'Low stock'));
  return row;
}

// ----- The card shown on the marketplace -----
export function listingCard(l) {
  const user = getUser();
  const soldOut = l.freshness === 'sold_out';
  const card = el('article', `listing-item${soldOut ? ' dim' : ''}`);

  const title = el('a', 'item-title', l.produce_name + (l.variety ? ` (${l.variety})` : ''));
  title.href = `listing.html?id=${l.id}`;
  const head = el('div', 'item-head');
  head.append(title);

  const seller = el('div', 'muted place');
  seller.append(icon('fa-user'), l.seller_name);

  // Only buyers (and visitors, who will be asked to log in) can send inquiries
  let action;
  if (soldOut) {
    action = el('button', 'card-btn', 'Sold out');
    action.disabled = true;
  } else if (!user || user.role === 'buyer') {
    action = el('a', 'btn card-btn');
    action.href = `listing.html?id=${l.id}`;
    action.append(icon('fa-paper-plane'), ' Make inquiry');
  } else {
    action = el('a', 'btn outline card-btn', 'View details');
    action.href = `listing.html?id=${l.id}`;
  }

  card.append(
    head,
    el('div', 'price', `${money(l.unit_price)} / ${l.unit}`),
    placeLine(l),
    seller,
    stockMeter(l),
    tagRow(l),
    action
  );
  return card;
}