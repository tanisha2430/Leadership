import 'dotenv/config'
import 'express-async-errors'
import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth.js'
import datlingsRouter from './routes/datlings.js'
import scheduleRouter from './routes/schedule.js'
import activityRouter from './routes/activity.js'
import { requireAuth } from './middleware/require-auth.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', authRouter)
app.use('/api/datlings', requireAuth, datlingsRouter)
app.use('/api/schedule', requireAuth, scheduleRouter)
app.use('/api/activity', requireAuth, activityRouter)

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err)
  const code = (err as { code?: string } | null)?.code
  if (code === 'P2002') {
    return res.status(409).json({ error: 'A record with that value already exists. Please retry.' })
  }
  if (code === 'P2025') {
    return res.status(404).json({ error: 'Record not found.' })
  }
  res.status(500).json({ error: 'Internal server error' })
})

const port = Number(process.env.PORT) || 4000
app.listen(port, () => {
  console.log(`Datling TMS API listening on http://localhost:${port}`)
})
