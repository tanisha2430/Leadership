import { Router } from 'express'
import { prisma } from '../db.js'
import { serializeDatling, evaluationStatusToDb, recommendationToDb } from '../serializers.js'
import { requireLead } from '../middleware/require-lead.js'

const router = Router()

const DATLING_INCLUDE = {
  evaluations: { orderBy: { date: 'asc' as const } },
  badges: true,
}

// Deriving the next employeeId from row count breaks as soon as any datling is
// deleted (count() drops but past IDs remain, causing collisions). Use the
// highest existing numeric suffix instead, and retry once on a rare race.
async function nextEmployeeId(): Promise<string> {
  const existing = await prisma.datling.findMany({ select: { employeeId: true } })
  const maxSuffix = existing.reduce((max, d) => {
    const n = Number(d.employeeId.replace(/^DTL/, ''))
    return Number.isFinite(n) ? Math.max(max, n) : max
  }, 1000)
  return `DTL${maxSuffix + 1}`
}

router.get('/', async (_req, res) => {
  const datlings = await prisma.datling.findMany({ include: DATLING_INCLUDE, orderBy: { createdAt: 'asc' } })
  res.json(datlings.map(serializeDatling))
})

router.get('/:id', async (req, res) => {
  const datling = await prisma.datling.findUnique({ where: { id: req.params.id }, include: DATLING_INCLUDE })
  if (!datling) return res.status(404).json({ error: 'Datling not found' })
  res.json(serializeDatling(datling))
})

router.post('/', requireLead, async (req, res) => {
  const body = req.body
  const maxAttempts = 3
  let lastError: unknown

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const employeeId = await nextEmployeeId()
    try {
      const created = await prisma.datling.create({
        data: {
          employeeId,
          name: body.name,
          photoUrl: body.photoUrl ?? null,
          batch: body.batch,
          mentor: body.mentor,
          email: body.email,
          joinedOn: new Date(body.joinedOn),
          xp: body.xp ?? 0,
          evaluationStatus: evaluationStatusToDb(body.evaluationStatus ?? 'due') as any,
        },
        include: DATLING_INCLUDE,
      })
      return res.status(201).json(serializeDatling(created))
    } catch (err) {
      lastError = err
      if ((err as { code?: string } | null)?.code !== 'P2002') throw err
      // employeeId collision from a concurrent request — recompute and retry
    }
  }
  throw lastError
})

router.patch('/:id', requireLead, async (req, res) => {
  const body = req.body
  const patch: Record<string, unknown> = {}
  if (body.name !== undefined) patch.name = body.name
  if (body.mentor !== undefined) patch.mentor = body.mentor
  if (body.batch !== undefined) patch.batch = body.batch
  if (body.photoUrl !== undefined) patch.photoUrl = body.photoUrl

  const updated = await prisma.datling.update({
    where: { id: req.params.id },
    data: patch,
    include: DATLING_INCLUDE,
  })
  res.json(serializeDatling(updated))
})

router.post('/:id/evaluations', requireLead, async (req, res) => {
  const e = req.body
  await prisma.evaluation.create({
    data: {
      datlingId: req.params.id,
      date: new Date(e.date),
      evaluationRound: e.evaluationRound,
      evaluatorName: e.evaluatorName,
      evaluatorDesignation: e.evaluatorDesignation,
      department: e.department,
      scores: e.scores,
      totalScore: e.totalScore,
      strengths: e.strengths,
      improvementAreas: e.improvementAreas,
      recommendation: recommendationToDb(e.recommendation) as any,
    },
  })
  const updated = await prisma.datling.update({
    where: { id: req.params.id },
    data: { evaluationStatus: 'up_to_date' },
    include: DATLING_INCLUDE,
  })
  await prisma.activityItem.create({
    data: {
      type: 'evaluation',
      message: `${updated.name}'s evaluation was submitted by ${e.evaluatorName}`,
      datlingId: updated.id,
    },
  })
  res.status(201).json(serializeDatling(updated))
})

router.patch('/:id/evaluations/:evaluationId', requireLead, async (req, res) => {
  const e = req.body
  const patch: Record<string, unknown> = {}
  if (e.date !== undefined) patch.date = new Date(e.date)
  if (e.evaluationRound !== undefined) patch.evaluationRound = e.evaluationRound
  if (e.evaluatorName !== undefined) patch.evaluatorName = e.evaluatorName
  if (e.evaluatorDesignation !== undefined) patch.evaluatorDesignation = e.evaluatorDesignation
  if (e.department !== undefined) patch.department = e.department
  if (e.scores !== undefined) patch.scores = e.scores
  if (e.totalScore !== undefined) patch.totalScore = e.totalScore
  if (e.strengths !== undefined) patch.strengths = e.strengths
  if (e.improvementAreas !== undefined) patch.improvementAreas = e.improvementAreas
  if (e.recommendation !== undefined) patch.recommendation = recommendationToDb(e.recommendation) as any

  await prisma.evaluation.update({
    where: { id: req.params.evaluationId, datlingId: req.params.id },
    data: patch,
  })
  const updated = await prisma.datling.findUnique({ where: { id: req.params.id }, include: DATLING_INCLUDE })
  if (!updated) return res.status(404).json({ error: 'Datling not found' })
  res.json(serializeDatling(updated))
})

router.delete('/:id/evaluations/:evaluationId', requireLead, async (req, res) => {
  await prisma.evaluation.delete({ where: { id: req.params.evaluationId, datlingId: req.params.id } })
  const updated = await prisma.datling.findUnique({ where: { id: req.params.id }, include: DATLING_INCLUDE })
  if (!updated) return res.status(404).json({ error: 'Datling not found' })
  res.json(serializeDatling(updated))
})

router.delete('/:id/badges/:key', requireLead, async (req, res) => {
  await prisma.badge.deleteMany({ where: { datlingId: req.params.id, key: req.params.key } })
  const updated = await prisma.datling.findUnique({ where: { id: req.params.id }, include: DATLING_INCLUDE })
  if (!updated) return res.status(404).json({ error: 'Datling not found' })
  res.json(serializeDatling(updated))
})

router.post('/:id/badges', requireLead, async (req, res) => {
  const b = req.body
  await prisma.badge.create({
    data: {
      datlingId: req.params.id,
      key: b.key,
      label: b.label,
      description: b.description,
      awardedOn: new Date(b.awardedOn),
      awardedBy: b.awardedBy,
    },
  })
  const updated = await prisma.datling.findUnique({ where: { id: req.params.id }, include: DATLING_INCLUDE })
  if (!updated) return res.status(404).json({ error: 'Datling not found' })
  await prisma.activityItem.create({
    data: { type: 'badge', message: `${updated.name} earned the ${b.label} badge`, datlingId: updated.id },
  })
  res.status(201).json(serializeDatling(updated))
})

router.delete('/:id', requireLead, async (req, res) => {
  const datling = await prisma.datling.findUnique({ where: { id: req.params.id } })
  if (!datling) return res.status(404).json({ error: 'Datling not found' })
  await prisma.datling.delete({ where: { id: req.params.id } })
  res.status(204).end()
})

export default router
