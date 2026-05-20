import { useState } from 'react'
import { useEffect } from 'react'

export default function EditNote({ note, onSubmit }) {
  const [title, setTitle] = useState(note.title)
  const [description, setDescription] = useState(note.description)
  const [errors, setErrors] = useState({})
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setHasChanges(title !== note.title || description !== note.description)
  }, [title, description, note.title, note.description])

  function validate() {
    const next = {}
    if (!title.trim()) next.title = 'Title is required'
    if (!description.trim()) next.description = 'Description is required'
    return next
  }

  function handleSubmit(e) {
    e.preventDefault()
    const next = validate()
    if (Object.keys(next).length > 0) {
      setErrors(next)
      return
    }
    onSubmit({ title: title.trim(), description: description.trim() })
  }

  return (
    <form className="create-note-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="edit-note-title">Title</label>
        <input
          id="edit-note-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="field">
        <label htmlFor="edit-note-description">Description</label>
        <textarea
          id="edit-note-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
        {errors.description && <span className="error">{errors.description}</span>}
      </div>

      <button type="submit" disabled={!hasChanges} >Save</button>
    </form>
  )
}
