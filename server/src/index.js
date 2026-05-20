import express from 'express'
import cors from 'cors'
import notesRouter from './routes/notes.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/notes', notesRouter)
// app.use('/api/items', itemsRouter)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
