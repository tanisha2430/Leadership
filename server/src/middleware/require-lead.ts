import type { NextFunction, Response } from 'express'
import type { AuthedRequest } from './require-auth.js'

export function requireLead(req: AuthedRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== 'lead') {
    return res.status(403).json({ error: 'View-only access — you cannot make changes here' })
  }
  next()
}
