import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined

  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' })
  }

  const secret = process.env.SESSION_SECRET
  if (!secret) {
    console.error('SESSION_SECRET is not set on the server')
    return res.status(500).json({ error: 'Login is not configured on the server' })
  }

  try {
    jwt.verify(token, secret)
    next()
  } catch {
    res.status(401).json({ error: 'Session expired, please log in again' })
  }
}
