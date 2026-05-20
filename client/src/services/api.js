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

// add resource functions here, e.g.:
// export const thingsApi = {
//   getAll: () => request('/things'),
//   create: (data) => request('/things', { method: 'POST', body: JSON.stringify(data) }),
// }
