const base = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:7000';
const API = base.endsWith('/api') ? base : (base + '/api');

export const api = async (path: string, init?: RequestInit) => {
  const headers: any = { 'Content-Type': 'application/json', ...(init?.headers || {}) };
  if (process.env.NEXT_PUBLIC_API_KEY) headers['x-api-key'] = process.env.NEXT_PUBLIC_API_KEY;
  const res = await fetch(`${API}${path}`, { ...init, headers });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || 'API error');
  }
  return res.json();
};
