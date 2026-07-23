import { Router } from 'express'
import { prisma } from '../db.js'
import { serializeActivityItem } from '../serializers.js'

const router = Router()

router.get('/', async (_req, res) => {
  const items = await prisma.activityItem.findMany({ orderBy: { timestamp: 'desc' }, take: 20 })
  res.json(items.map(serializeActivityItem))
})

export default router
