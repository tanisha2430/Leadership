import { Router } from 'express'
import { prisma } from '../db.js'
import { serializeScheduleSession } from '../serializers.js'
import { requireLead } from '../middleware/require-lead.js'

const router = Router()

router.get('/', async (_req, res) => {
  const sessions = await prisma.scheduleSession.findMany({ orderBy: { date: 'asc' } })
  res.json(sessions.map(serializeScheduleSession))
})

router.post('/', requireLead, async (req, res) => {
  const b = req.body
  const created = await prisma.scheduleSession.create({
    data: {
      date: new Date(b.date),
      time: b.time,
      title: b.title,
      batch: b.batch,
      trainer: b.trainer,
      location: b.location,
      notes: b.notes ?? null,
      status: 'upcoming',
    },
  })
  res.status(201).json(serializeScheduleSession(created))
})

router.patch('/:id', requireLead, async (req, res) => {
  const body = req.body
  const patch: Record<string, unknown> = {}
  if (body.date !== undefined) patch.date = new Date(body.date)
  if (body.time !== undefined) patch.time = body.time
  if (body.title !== undefined) patch.title = body.title
  if (body.batch !== undefined) patch.batch = body.batch
  if (body.trainer !== undefined) patch.trainer = body.trainer
  if (body.location !== undefined) patch.location = body.location
  if (body.notes !== undefined) patch.notes = body.notes

  const updated = await prisma.scheduleSession.update({ where: { id: req.params.id }, data: patch })
  res.json(serializeScheduleSession(updated))
})

router.delete('/:id', requireLead, async (req, res) => {
  await prisma.scheduleSession.delete({ where: { id: req.params.id } })
  res.status(204).end()
})

export default router
