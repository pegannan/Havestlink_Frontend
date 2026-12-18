// Use the local server while developing and the live one once the site is online.
const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
export const API_URL = isLocal
  ? 'http://localhost:3000'
  : 'https://havestlink-backend.onrender.com';