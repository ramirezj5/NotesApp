import { useState, useEffect } from 'react'
import CreateNote from './components/CreateNote'
import EditNote from './components/EditNote'
import ViewNote from './components/ViewNote'
import SearchNotes from './components/SearchNotes'
import { notesApi } from './services/api'
import './App.css'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [notes, setNotes] = useState([])

  useEffect(() => {
    notesApi.getAll().then(setNotes)
  }, [])

  async function handleCreateNote(note) {
    const created = await notesApi.create(note)
    setNotes((prev) => [...prev, created])
    setModalOpen(false)
  }

  async function handleDeleteNote(id) {
    await notesApi.remove(id)
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  async function handleEditNote(data) {
    const updated = await notesApi.update(editingNote.id, data)
    setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)))
    setEditingNote(null)
  }

  async function handleSearch(filterTitle) {
    const results = await notesApi.getAll(filterTitle)
    setNotes(results)
  }

  async function handleClear() {
    const all = await notesApi.getAll()
    setNotes(all)
  }

  return (
    <>
      <nav className="navbar">
        <span className="navbar-title">Notes</span>
        <button className="navbar-add" onClick={() => setModalOpen(true)}>+</button>
      </nav>

      <div className="search-container">
        <SearchNotes onSearch={handleSearch} onClear={handleClear} />
      </div>

      <main className="notes-grid">
        {notes.map((note) => (
          <ViewNote key={note.id} note={note} onDelete={handleDeleteNote} onEdit={setEditingNote} />
        ))}
      </main>

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>New Note</h2>
              <button className="modal-close" onClick={() => setModalOpen(false)}>✕</button>
            </div>
            <CreateNote onSubmit={handleCreateNote} />
          </div>
        </div>
      )}

      {editingNote && (
        <div className="modal-overlay" onClick={() => setEditingNote(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Note</h2>
              <button className="modal-close" onClick={() => setEditingNote(null)}>✕</button>
            </div>
            <EditNote note={editingNote} onSubmit={handleEditNote} />
          </div>
        </div>
      )}
    </>
  )
}
