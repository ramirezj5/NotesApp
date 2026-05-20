import { useState, useRef, useEffect } from 'react'

export default function ViewNote({ note, onDelete, onEdit }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  return (
    <div className="view-note">
      <div className="view-note-header">
        <h3 className="view-note-title">{note.title}</h3>
        <div className="view-note-menu" ref={menuRef}>
          <button className="menu-trigger" onClick={() => setMenuOpen((o) => !o)}>⋯</button>
          {menuOpen && (
            <ul className="menu-dropdown">
              <li>
                <button
                  className="menu-item"
                  onClick={() => { setMenuOpen(false); onEdit(note) }}
                >
                  Edit
                </button>
              </li>
              <li>
                <button
                  className="menu-item menu-item--danger"
                  onClick={() => { setMenuOpen(false); onDelete(note.id) }}
                >
                  Delete
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
      <p className="view-note-description">{note.description}</p>
    </div>
  )
}
