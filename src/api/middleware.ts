import { Request, Response, NextFunction } from 'express'
import { validateEmail } from '../utils/validator'

export function validateRequest(req: Request, res: Response, next: NextFunction) {
  if (!req.body) return res.status(400).json({ error: 'Request body required' })
  if (req.body.email && !validateEmail(req.body.email)) {
    return res.status(400).json({ error: 'Invalid email format' })
  }
  next()
}

export function rateLimiter(maxRequests: number, windowMs: number) {
  const requests = new Map<string, number[]>()
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || 'unknown'
    const now = Date.now()
    const windowStart = now - windowMs
    const userRequests = (requests.get(ip) || []).filter(t => t > windowStart)
    if (userRequests.length >= maxRequests) {
      return res.status(429).json({ error: 'Too many requests' })
    }
    userRequests.push(now)
    requests.set(ip, userRequests)
    next()
  }
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error('[Error]', err.message)
  res.status(500).json({ error: 'Internal server error', requestId: req.headers['x-request-id'] })
}
