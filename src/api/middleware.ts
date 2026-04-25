import { Request, Response, NextFunction } from 'express'

export function validateRequest(req: Request, res: Response, next: NextFunction) {
  if (!req.body) return res.status(400).json({ error: 'Request body required' })
  const contentType = req.headers['content-type']
  if (req.method !== 'GET' && !contentType?.includes('application/json')) {
    return res.status(415).json({ error: 'Content-Type must be application/json' })
  }
  next()
}

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now()
  res.on('finish', () => {
    console.log(`${req.method} ${req.path} ${res.statusCode} ${Date.now() - start}ms`)
  })
  next()
}

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  res.status(500).json({ error: err.message })
}
