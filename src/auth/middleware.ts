import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { refreshToken } from './tokenService'

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!, { algorithms: ['HS256'] })
    req.user = decoded
    req.tokenExpiry = (decoded as any).exp
    next()
  } catch (err: any) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired', code: 'TOKEN_EXPIRED' })
    }
    return res.status(401).json({ error: 'Invalid token' })
  }
}

export function requireRole(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if ((req.user as any)?.role !== role) return res.status(403).json({ error: 'Forbidden' })
    next()
  }
}
