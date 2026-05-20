import { Router } from 'express'
import db from '../db/index.js'

const router = Router()
const items = db.collection('items')

router.get('/', (req, res) => {
  res.json(items.findAll())
})

router.get('/:id', (req, res) => {
  const item = items.findById(Number(req.params.id))
  if (!item) return res.status(404).json({ message: 'Not found' })
  res.json(item)
})

router.post('/', (req, res) => {
  const { name } = req.body
  if (!name?.trim()) return res.status(400).json({ message: 'name is required' })
  const item = items.create({ name: name.trim() })
  res.status(201).json(item)
})

router.put('/:id', (req, res) => {
  const updated = items.update(Number(req.params.id), req.body)
  if (!updated) return res.status(404).json({ message: 'Not found' })
  res.json(updated)
})

router.delete('/:id', (req, res) => {
  const deleted = items.remove(Number(req.params.id))
  if (!deleted) return res.status(404).json({ message: 'Not found' })
  res.sendStatus(204)
})

export default router
