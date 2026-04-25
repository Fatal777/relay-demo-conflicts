import { Request, Response, NextFunction } from 'express'

export function validateRequest(req: Request, res: Response, next: NextFunction) {
  if (!req.body) return res.status(400).json({ error: 'Request body required' })
  next()
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
}
