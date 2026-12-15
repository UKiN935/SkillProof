import { request } from './mockHttp.js';

export async function apiRequest(endpoint, options = {}) {
  const fullPath = endpoint.startsWith('/api') ? endpoint : `/api${endpoint}`;
  return request(fullPath, options);
}

export function closeTestServer() {
  return Promise.resolve();
}
