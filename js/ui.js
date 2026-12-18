import { getUser, clearSession } from './auth.js';

// Links each role sees, after the shared Listings and Guides links.
const ROLE_LINKS = {
  farmer: [['My listings', 'my-listings.html'], ['Inbox', 'inbox.html']],
  buyer: [['My inquiries', 'my-inquiries.html']],
  admin: [['Dashboard', 'admin.html']],
};

// Small icons for the phone tab bar
const ICONS = {
  Listings: '🛒', Guides: '📘', 'My listings': '📦', Inbox: '📥',
  'My inquiries': '📨', Dashboard: '📊', Profile: '👤', Login: '🔑', Register: '📝',
};

function makeLink(text, href, here) {
  const a = document.createElement('a');
  a.textContent = text;
  a.href = href;
  if (href === here) a.className = 'active';
  return a;
}

// Draws the top bar, and on phones a bottom tab bar with the same links.
export function renderNavbar() {
  const user = getUser();
  const here = location.pathname.split('/').pop() || 'index.html';

  const links = [['Listings', 'listings.html'], ['Guides', 'guides.html']];
  if (user) links.push(...(ROLE_LINKS[user.role] || []), ['Profile', 'profile.html']);
  else links.push(['Login', 'login.html'], ['Register', 'register.html']);

  // Top bar
  const nav = document.getElementById('nav');
  nav.className = 'topnav';
  nav.textContent = '';
  const brand = makeLink('HarvestLink', 'listings.html', '');
  brand.className = 'brand';
  const group = document.createElement('div');
  group.className = 'links';
  links.forEach(([text, href]) => group.append(makeLink(text, href, here)));
  nav.append(brand, group);

  // Logout stays visible on phones too, so it is outside the hidden link group
  if (user) {
    const out = makeLink('Logout', '#', '');
    out.onclick = (e) => {
      e.preventDefault();
      clearSession();
      location.href = 'login.html';
    };
    nav.append(out);
  }

  // Phone tab bar (hidden by CSS on wider screens)
  document.querySelector('.tabbar')?.remove();
  const tabs = document.createElement('nav');
  tabs.className = 'tabbar';
  links.forEach(([text, href]) => {
    const a = makeLink('', href, here);
    const ico = document.createElement('span');
    ico.className = 'ico';
    ico.textContent = ICONS[text] || '•';
    const label = document.createElement('span');
    label.textContent = text;
    a.append(ico, label);
    tabs.append(a);
  });
  document.body.append(tabs);
}

export function showMessage(el, text, type = 'error') {
  el.textContent = text; // textContent, never innerHTML, so user text can't run as code
  el.className = `msg ${type}`;
}

// Turns an API error into one readable sentence.
export function errorText(err) {
  return err.details && err.details.length
    ? err.details.map((d) => d.message).join(' ')
    : err.message;
}