import { Router } from 'express'
import db from '../db/index.js'

const router = Router()
const notes = db.collection('notes')

router.get('/', (req, res) => {
  const { filterTitle } = req.query
  if (filterTitle) {
    const regex = new RegExp(filterTitle, 'i')
    return res.json(notes.find((note) => regex.test(note.title)))
  }
  res.json(notes.findAll())
})

// if filterTitle is provided, return the notes that match the filterTitle? 
router.get('/:id', (req, res) => {
  const note = notes.findById(Number(req.params.id))
  if (!note) return res.status(404).json({ message: 'Not found' })
  res.json(note)
})

router.post('/', (req, res) => {
  const { title, description } = req.body
  if (!title?.trim()) return res.status(400).json({ message: 'title is required' })
  const note = notes.create({ title: title.trim(), description: description ?? '' })
  res.status(201).json(note)
})

router.put('/:id', (req, res) => {
  const updated = notes.update(Number(req.params.id), req.body)
  if (!updated) return res.status(404).json({ message: 'Not found' })
  res.json(updated)
})

router.delete('/:id', (req, res) => {
  const deleted = notes.remove(Number(req.params.id))
  if (!deleted) return res.status(404).json({ message: 'Not found' })
  res.sendStatus(204)
})

export default router
