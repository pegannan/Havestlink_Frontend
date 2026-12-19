import { api } from './api.js';
import { getUser, clearSession, homePageFor } from './auth.js';

// Remembers when a buyer last looked at their inquiries, so we only flag new answers
const SEEN_KEY = 'hl_inquiries_seen';

// On these pages the phone bottom bar and the back button would only get in the way
const AUTH_PAGES = ['login.html', 'register.html'];

// Crops offered as quick choices in the "Find produce" pop-up
const FIND_CROPS = ['Tomatoes', 'Maize', 'Cassava', 'Plantain', 'Yam', 'Rice'];

// Every menu entry is [label, page, Font Awesome icon]. A fourth item of true
// marks the round "create" button in the phone bottom bar, and an optional fifth
// item is a function to run instead of simply following the link.
const market = ['Marketplace', 'listings.html', 'fa-store'];
const guides = ['Guides', 'guides.html', 'fa-book-open'];
const myListings = ['My listings', 'my-listings.html', 'fa-box-open'];
const farmerInbox = ['Inbox', 'inbox.html', 'fa-message'];
const myInquiries = ['My inquiries', 'my-inquiries.html', 'fa-paper-plane'];
const dashboard = ['Dashboard', 'admin.html', 'fa-chart-line'];
const profile = ['Profile', 'profile.html', 'fa-user'];
const login = ['Log in', 'login.html', 'fa-right-to-bracket'];
const register = ['Register', 'register.html', 'fa-user-plus'];
const postProduce = ['Post produce', 'listing-form.html', 'fa-plus'];
const createListing = [...postProduce, true];
const findProduce = ['Find produce', 'listings.html', 'fa-magnifying-glass', true, openFindSheet];

// Side menu on tablets and desktops. Farmers get "Post produce" first.
const MENUS = {
  farmer: [postProduce, market, myListings, farmerInbox, guides],
  buyer: [market, myInquiries, guides],
  admin: [market, dashboard, guides],
  guest: [market, guides, login, register],
};

// Bottom bar on phones
const BOTTOM_BARS = {
  farmer: [market, myListings, createListing, farmerInbox, guides],
  buyer: [market, guides, findProduce, myInquiries, profile],
  admin: [market, dashboard, guides],
  guest: [market, guides, login, register],
};

// Where the inbox icon in the header leads
const INBOX_PAGE = { farmer: 'inbox.html', buyer: 'my-inquiries.html' };

function make(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

function icon(name) {
  const i = make('i', `fa-solid ${name}`);
  i.setAttribute('aria-hidden', 'true');
  return i;
}

function logOut() {
  clearSession();
  location.href = 'login.html';
}

// A link with an icon, used in the side menu, the profile menu and the bottom bar
function iconLink([label, href, iconName, isCreate, onClick], here) {
  const a = make('a');
  a.href = href;
  if (onClick) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      onClick();
    });
  }
  if (isCreate) {
    a.className = 'create';
    a.setAttribute('aria-label', label);
    a.append(icon(iconName));
    return a;
  }
  if (href === here) {
    a.className = 'current';
    a.setAttribute('aria-current', 'page');
  }
  a.append(icon(iconName), label);
  return a;
}

// ----- Dropdowns: only one open at a time, closed by an outside click or Escape -----
let openDropdown = null;

function closeDropdown() {
  if (!openDropdown) return;
  openDropdown.panel.hidden = true;
  openDropdown.button.setAttribute('aria-expanded', 'false');
  openDropdown = null;
}

// Also used by the three-dot menus on listing cards
export function wireDropdown(button, panel) {
  button.setAttribute('aria-haspopup', 'true');
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', (e) => {
    e.stopPropagation(); // otherwise the document click below would close it straight away
    const wasOpen = openDropdown && openDropdown.panel === panel;
    closeDropdown();
    if (!wasOpen) {
      panel.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      openDropdown = { button, panel };
    }
  });
}

// ----- Side menu (the hamburger opens this) -----
let setSidebarOpen = () => {};

function buildSidebar(role, here, user) {
  document.querySelectorAll('.sidebar, .scrim').forEach((node) => node.remove());

  const scrim = make('div', 'scrim');
  const side = make('aside', 'sidebar');
  side.setAttribute('aria-label', 'Main menu');
  side.setAttribute('aria-hidden', 'true');

  const head = make('div', 'sidebar-head');
  const title = make('span');
  title.append(icon('fa-seedling'), 'HarvestLink');
  const close = make('button', 'icon-btn');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close menu');
  close.append(icon('fa-xmark'));
  head.append(title, close);

  const links = make('nav');
  MENUS[role].forEach((entry) => {
    const link = iconLink(entry, here);
    if (entry === postProduce) link.classList.add('highlight'); // the farmer's main action
    links.append(link);
  });

  // Bottom of the menu: who is signed in, or the sign in buttons
  const foot = make('div', 'sidebar-foot');
  if (user) {
    const card = make('a', 'user-card');
    card.href = 'profile.html';
    const who = make('span', '', user.name);
    who.append(make('small', '', user.role));
    card.append(icon('fa-circle-user'), who);
    const out = make('button', 'secondary');
    out.type = 'button';
    out.append(icon('fa-right-from-bracket'), ' Log out');
    out.onclick = logOut;
    foot.append(card, out);
  } else {
    const signIn = make('a', 'btn');
    signIn.href = 'login.html';
    signIn.textContent = 'Log in';
    const join = make('a', 'btn outline');
    join.href = 'register.html';
    join.textContent = 'Create an account';
    foot.append(signIn, join);
  }

  side.append(head, links, foot);
  document.body.append(scrim, side);

  setSidebarOpen = (open) => {
    side.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    side.setAttribute('aria-hidden', String(!open));
  };
  close.onclick = () => setSidebarOpen(false);
  scrim.onclick = () => setSidebarOpen(false);
}

document.addEventListener('click', closeDropdown);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  closeDropdown();
  setSidebarOpen(false);
});

// ----- "What are you looking for?" pop-up for the buyer's round button -----
// It sends the buyer to the marketplace with their search already applied.
function openFindSheet() {
  const sheet = make('dialog', 'sheet');
  const form = make('form');

  const close = make('button', 'icon-btn close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  close.append(icon('fa-xmark'));
  close.onclick = () => sheet.close();

  const what = make('input');
  Object.assign(what, { name: 'q', type: 'search', autofocus: true, placeholder: 'e.g. white maize, tomatoes' });
  what.setAttribute('aria-label', 'What are you looking for?');

  // The chosen crop chip is kept in a hidden field
  const crop = make('input');
  crop.type = 'hidden';
  crop.name = 'produce';
  const chips = make('div', 'chips');
  FIND_CROPS.forEach((name) => {
    const chip = make('button', 'chip', name);
    chip.type = 'button';
    chip.onclick = () => {
      const wasOn = chip.classList.contains('on');
      chips.querySelectorAll('.chip').forEach((c) => c.classList.remove('on'));
      chip.classList.toggle('on', !wasOn);
      crop.value = wasOn ? '' : name;
    };
    chips.append(chip);
  });

  const where = make('input');
  Object.assign(where, { name: 'location', placeholder: 'Where? Market or region (optional)' });
  where.setAttribute('aria-label', 'Where?');

  const go = make('button');
  go.type = 'submit';
  go.append(icon('fa-magnifying-glass'), ' Show me what is available');

  form.append(make('h2', '', 'What are you looking for?'), what, chips, where, crop, go);
  form.onsubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const [key, value] of new FormData(form)) if (value.trim()) params.set(key, value.trim());
    location.href = 'listings.html' + (params.toString() ? `?${params}` : '');
  };

  sheet.append(close, form);
  // A click on the dark area around the sheet closes it
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener('close', () => sheet.remove());
  document.body.append(sheet);
  sheet.showModal();
}

// ----- The little number on the inbox icon -----
// Farmers see how many requests are waiting. Buyers see how many answers
// arrived since they last opened "My inquiries".
async function updateInboxCount(role, badge, here) {
  try {
    let count = 0;
    if (role === 'farmer') {
      const { inquiries } = await api('/me/inquiries/received?status=pending');
      count = inquiries.length;
    } else if (role === 'buyer') {
      if (here === 'my-inquiries.html') {
        localStorage.setItem(SEEN_KEY, String(Date.now())); // they are looking right now
      } else {
        const { inquiries } = await api('/me/inquiries');
        const lastSeen = Number(localStorage.getItem(SEEN_KEY)) || 0;
        count = inquiries.filter(
          (i) => i.status !== 'pending' && new Date(i.responded_at).getTime() > lastSeen
        ).length;
      }
    }
    badge.textContent = count > 9 ? '9+' : String(count);
    badge.hidden = count === 0;
  } catch {
    // The count is a nicety, so a failure here should never break the page
  }
}

// An icon button with a text label to the LEFT of the icon (the label only shows on wider screens)
function labelledButton(tag, iconName, label) {
  const b = make(tag, 'icon-btn has-label');
  b.append(make('span', 'label', label), icon(iconName));
  return b;
}

// A "Back" button at the top of the page. Not needed on a role's home page or the sign-in pages.
function addBackButton(role, here, skip) {
  const main = document.querySelector('main');
  if (!main || skip || here === homePageFor(role)) return;
  main.querySelector('.back-btn')?.remove();

  const back = make('button', 'back-btn');
  back.type = 'button';
  back.append(icon('fa-arrow-left'), 'Back');
  back.onclick = () => {
    // Go back one step if they came from another page here, otherwise to their home page
    const cameFromSite = document.referrer.startsWith(location.origin);
    if (cameFromSite && history.length > 1) history.back();
    else location.href = homePageFor(role);
  };
  main.prepend(back);
}

// ----- Build the header, the side menu, the back button and the phone bottom bar -----
export function renderNavbar() {
  const user = getUser();
  const role = user ? user.role : 'guest';
  const here = location.pathname.split('/').pop() || 'index.html';
  const justRegistered = new URLSearchParams(location.search).has('welcome');

  const header = document.getElementById('nav');
  header.className = 'site-header';
  header.textContent = '';

  // Left: hamburger (tablet and desktop only) and the name
  const menuButton = make('button', 'icon-btn menu-btn');
  menuButton.type = 'button';
  menuButton.setAttribute('aria-label', 'Open menu');
  menuButton.append(icon('fa-bars'));
  buildSidebar(role, here, user);
  menuButton.onclick = (e) => {
    e.stopPropagation();
    setSidebarOpen(true);
  };

  const brand = make('a', 'brand');
  brand.href = 'listings.html';
  brand.append(icon('fa-seedling'), 'HarvestLink');
  header.append(menuButton, brand);

  // Right: inbox, then profile. Guests just get a log in link.
  if (!user) {
    const link = make('a', 'header-link', 'Log in');
    link.href = 'login.html';
    header.append(link);
  } else {
    if (INBOX_PAGE[role]) {
      const inbox = labelledButton('a', 'fa-message', 'Inbox');
      inbox.href = INBOX_PAGE[role];
      if (INBOX_PAGE[role] === here) inbox.classList.add('current');
      inbox.setAttribute('aria-label', 'Inbox');
      const count = make('span', 'count');
      count.hidden = true;
      inbox.append(count);
      header.append(inbox);
      updateInboxCount(role, count, here);
    }

    const profileButton = labelledButton('button', 'fa-circle-user', 'Profile');
    profileButton.type = 'button';
    profileButton.setAttribute('aria-label', 'Account menu');

    const panel = make('div', 'dropdown right');
    panel.hidden = true;
    const head = make('div', 'menu-head', user.name);
    head.append(make('small', '', user.role));
    const logout = make('button');
    logout.type = 'button';
    logout.append(icon('fa-right-from-bracket'), 'Log out');
    logout.onclick = logOut;
    panel.append(head, iconLink(profile, here), logout);
    wireDropdown(profileButton, panel);
    header.append(profileButton, panel);
  }

  const onSignInFlow = AUTH_PAGES.includes(here) || justRegistered;
  addBackButton(role, here, onSignInFlow);

  // Phone bottom bar (CSS hides it on wider screens). Not wanted while signing up or in.
  document.querySelector('.bottom-bar')?.remove();
  if (onSignInFlow) {
    document.body.classList.add('no-bar');
    return;
  }
  const bar = make('nav', 'bottom-bar');
  BOTTOM_BARS[role].forEach((entry) => bar.append(iconLink(entry, here)));
  document.body.append(bar);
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