const BASE = '/api'

export async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }))
    throw new Error(error.message || 'Request failed')
  }
  return res.status === 204 ? null : res.json()
}

export const notesApi = {
  getAll: (filterTitle) => {
    const path = filterTitle ? `/notes?filterTitle=${encodeURIComponent(filterTitle)}` : '/notes'
    return request(path)
  },
  getById: (id) => request(`/notes/${id}`),
  create: (data) => request('/notes', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/notes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/notes/${id}`, { method: 'DELETE' }),
}
