import { useState } from 'react'

export default function SearchNotes({ onSearch, onClear }) {
  const [query, setQuery] = useState('')

  function handleSearch() {
    if (query.trim()) onSearch(query.trim())
  }

  function handleClear() {
    setQuery('')
    onClear()
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search notes by title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="search-btn" onClick={handleSearch}>Search</button>
      <button className="clear-btn" onClick={handleClear}>Clear</button>
    </div>
  )
}
