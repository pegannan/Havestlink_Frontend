// the h1_token and user representthe current session
const TOKEN_KEY = 'hl_token';
const USER_KEY = 'hl_user';

export function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function getUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
}
export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// every role has its own home page. 
// farmer lands on my-listings.html, admin lands on admin.html, and anyone else (including guests) lands on listings.html
export function homePageFor(role) {
  if (role === 'farmer') return 'my-listings.html';
  if (role === 'admin') return 'admin.html';
  return 'listings.html'; // buyers
}

// Call at the top of a protected page. Sends guests to login if needed.
export function requireLogin(roles) {
  const user = getUser();
  if (!getToken() || !user) { location.href = 'login.html'; return null; }
  if (roles && !roles.includes(user.role)) { location.href = homePageFor(user.role); return null; }
  return user;
}