import { Router } from 'express'
import jwt from 'jsonwebtoken'

const router = Router()

router.post('/login', async (req, res) => {
  const { username, password } = req.body ?? {}
  const expectedUsername = process.env.PORTAL_USERNAME
  const expectedPassword = process.env.PORTAL_PASSWORD
  const secret = process.env.SESSION_SECRET

  if (!expectedUsername || !expectedPassword || !secret) {
    console.error('PORTAL_USERNAME, PORTAL_PASSWORD, or SESSION_SECRET is not set on the server')
    return res.status(500).json({ error: 'Login is not configured on the server' })
  }

  if (username !== expectedUsername || password !== expectedPassword) {
    return res.status(401).json({ error: 'Incorrect username or password' })
  }

  const token = jwt.sign({ sub: username }, secret, { expiresIn: '30d' })
  res.json({ token })
})

export default router
