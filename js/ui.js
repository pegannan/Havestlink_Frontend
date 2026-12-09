import { getUser, clearSession } from './auth.js';

const ROLE_LINKS = {
  farmer: [['My listings', 'my-listings.html'], ['Inbox', 'inbox.html']],
  buyer: [['My inquiries', 'my-inquiries.html']],
  admin: [['Dashboard', 'admin.html']],
};

// Fills <nav id="nav"> based on who is logged in.
export function renderNavbar() {
  const nav = document.getElementById('nav');
  const user = getUser();
  nav.textContent = '';
  const add = (text, href) => {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = href;
    nav.append(a);
    return a;
  };

  add('HarvestLink', 'index.html').className = 'brand';
  add('Listings', 'listings.html');
  add('Guides', 'guides.html');

  if (!user) {
    add('Login', 'login.html');
    add('Register', 'register.html');
    return;
  }
  (ROLE_LINKS[user.role] || []).forEach(([text, href]) => add(text, href));
  add('Profile', 'profile.html');
  add('Logout', '#').onclick = (e) => {
    e.preventDefault();
    clearSession();
    location.href = 'login.html';
  };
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