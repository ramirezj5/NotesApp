import { useState } from 'react'

export default function CreateNote({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})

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
    onSubmit?.({ title: title.trim(), description: description.trim() })
    setTitle('')
    setDescription('')
    setErrors({})
  }

  return (
    <form className="create-note-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="note-title">Title</label>
        <input
          id="note-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="field">
        <label htmlFor="note-description">Description</label>
        <textarea
          id="note-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Note description"
          rows={4}
        />
        {errors.description && <span className="error">{errors.description}</span>}
      </div>

      <button type="submit">Create Note</button>
    </form>
  )
}
