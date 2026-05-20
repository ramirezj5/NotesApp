# Interview Template

React + Vite frontend, Express backend, in-memory database.

## Quick start

```bash
git clone <repo-url>
cd interview-template
npm run install:all
npm run dev
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend  | http://localhost:3001 |

The Vite dev server proxies `/api/*` to the Express server, so fetch calls in the frontend use relative paths (`/api/items`) with no CORS issues.

## Structure

```
├── client/               # React + Vite
│   └── src/
│       ├── services/
│       │   └── api.js    # fetch wrapper — add new resource functions here
│       ├── App.jsx       # example CRUD UI
│       └── main.jsx
└── server/
    └── src/
        ├── db/
        │   └── index.js  # InMemoryDB class — add collections as needed
        ├── routes/
        │   └── items.js  # example CRUD router
        └── index.js      # Express entry point
```

## Adding a new resource

**1. Add a route file** `server/src/routes/widgets.js` — copy `items.js` and change the collection name.

**2. Mount it** in `server/src/index.js`:
```js
import widgetsRouter from './routes/widgets.js'
app.use('/api/widgets', widgetsRouter)
```

**3. Add an API service** in `client/src/services/api.js`:
```js
export const widgetsApi = {
  getAll: () => request('/widgets'),
  create: (data) => request('/widgets', { method: 'POST', body: JSON.stringify(data) }),
  // ...
}
```

## In-memory DB API

```js
const col = db.collection('things')

col.findAll()           // all documents
col.findById(id)        // single doc or null
col.find(predicate)     // filtered array
col.create(data)        // returns doc with auto-incremented id
col.update(id, patch)   // shallow merge, returns updated doc or null
col.remove(id)          // returns true/false
col.clear()             // reset collection
```
