class InMemoryDB {
  constructor() {
    // relates to the collections in the database
    this._store = {}
    // related to the id for the collection
    this._counters = {}
  }

  collection(name) {
    if (!this._store[name]) {
      this._store[name] = []
      this._counters[name] = 1
    }
    const store = this._store
    const counters = this._counters

    return {
      findAll: () => [...store[name]],

      findById: (id) => store[name].find((doc) => doc.id === id) ?? null,

      find: (predicate) => store[name].filter(predicate),

      create: (data) => {
        const doc = { id: counters[name]++, ...data }
        store[name].push(doc)
        return doc
      },

      update: (id, data) => {
        const idx = store[name].findIndex((doc) => doc.id === id)
        if (idx === -1) return null
        store[name][idx] = { ...store[name][idx], ...data }
        return store[name][idx]
      },

      remove: (id) => {
        const idx = store[name].findIndex((doc) => doc.id === id)
        if (idx === -1) return false
        store[name].splice(idx, 1)
        return true
      },

      clear: () => {
        store[name] = []
        counters[name] = 1
      },
    }
  }
}

export default new InMemoryDB()
