const API_BASE = '/api';
const TOKEN_KEY = 'rohit_portfolio_admin_token';

export const getStoredToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

export const setStoredToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
};

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const started = performance.now();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });
  const latencyMs = Math.round(performance.now() - started);

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }

  return { data, latencyMs };
}

export const api = {
  health: () => request('/health'),
  getProfile: () => request('/profile'),
  updateProfile: (payload) =>
    request('/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  getProjects: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'All') qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/projects${suffix}`);
  },
  createProject: (payload) =>
    request('/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),
  getSkills: () => request('/skills'),
  createSkill: (payload) =>
    request('/skills', { method: 'POST', body: JSON.stringify(payload) }),
  updateSkill: (id, payload) =>
    request(`/skills/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSkill: (id) => request(`/skills/${id}`, { method: 'DELETE' }),
  sendMessage: (payload) =>
    request('/messages', { method: 'POST', body: JSON.stringify(payload) }),
  getMessages: () => request('/messages'),
  markMessageRead: (id, read) =>
    request(`/messages/${id}`, { method: 'PATCH', body: JSON.stringify({ read }) }),
  deleteMessage: (id) => request(`/messages/${id}`, { method: 'DELETE' }),
  login: (password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ password }) }),
  verifyAuth: () => request('/auth/verify')
};
