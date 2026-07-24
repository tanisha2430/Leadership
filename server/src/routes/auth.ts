import { Router } from 'express'
import jwt from 'jsonwebtoken'

const router = Router()

router.post('/login', async (req, res) => {
  const { username, password } = req.body ?? {}
  const secret = process.env.SESSION_SECRET
  const leadUsername = process.env.PORTAL_USERNAME
  const leadPassword = process.env.PORTAL_PASSWORD
  const datlingUsername = process.env.DATLING_USERNAME
  const datlingPassword = process.env.DATLING_PASSWORD

  if (!leadUsername || !leadPassword || !datlingUsername || !datlingPassword || !secret) {
    console.error('Portal or datling login env vars, or SESSION_SECRET, are not set on the server')
    return res.status(500).json({ error: 'Login is not configured on the server' })
  }

  let role: 'lead' | 'datling' | undefined
  if (username === leadUsername && password === leadPassword) role = 'lead'
  else if (username === datlingUsername && password === datlingPassword) role = 'datling'

  if (!role) {
    return res.status(401).json({ error: 'Incorrect username or password' })
  }

  const token = jwt.sign({ sub: username, role }, secret, { expiresIn: '30d' })
  res.json({ token, role })
})

export default router
