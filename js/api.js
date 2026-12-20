// This file contains a helper function for making API calls to the backend.

import { API_URL } from './config.js';
import { getToken, clearSession } from './auth.js';

// for every call to the bacend. Adds the token automatically.
export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  const token = getToken();
  if (auth && token) headers['Authorization'] = `Bearer ${token}`;




  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }
  
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && auth && token) {
      clearSession();
      location.href = 'login.html?expired=1';
    }
    const err = new Error(data.error || 'Something went wrong');
    err.details = data.details;
    throw err;
  }
  return data;
}