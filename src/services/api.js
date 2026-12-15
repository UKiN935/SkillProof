/**
 * Frontend API Service Layer
 * Connects React views and context to the Node.js / Express REST API.
 */

const API_BASE = '/api';

export function getAuthToken() {
  return localStorage.getItem('skillproof_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('skillproof_token', token);
  } else {
    localStorage.removeItem('skillproof_token');
  }
}

async function request(endpoint, { method = 'GET', body = null } = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const err = new Error(data?.error || `Request failed with status ${res.status}`);
      err.status = res.status;
      err.data = data;
      throw err;
    }

    return data;
  } catch (err) {
    // Network or server offline error handling
    if (!err.status) {
      console.warn(`[API] Server unavailable at ${endpoint}. Using client fallback.`);
    }
    throw err;
  }
}

export const api = {
  get: (endpoint) => request(endpoint, { method: 'GET' }),
  post: (endpoint, body) => request(endpoint, { method: 'POST', body }),
  put: (endpoint, body) => request(endpoint, { method: 'PUT', body }),
  patch: (endpoint, body) => request(endpoint, { method: 'PATCH', body }),
  delete: (endpoint) => request(endpoint, { method: 'DELETE' })
};
