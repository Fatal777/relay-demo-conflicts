import { Router } from 'express'
import { authMiddleware } from '../auth/middleware'
import { requestLogger } from './middleware'

const router = Router()
router.use(requestLogger)

router.get('/users', authMiddleware, (req, res) => res.json({ users: [] }))
router.post('/users', authMiddleware, (req, res) => res.json({ created: true }))
router.get('/users/:id', authMiddleware, (req, res) => res.json({ user: { id: req.params.id } }))
router.put('/users/:id', authMiddleware, (req, res) => res.json({ updated: true }))
router.delete('/users/:id', authMiddleware, (req, res) => res.json({ deleted: true }))
router.get('/users/:id/activity', authMiddleware, (req, res) => res.json({ activity: [] }))
router.post('/users/:id/invite', authMiddleware, (req, res) => res.json({ invited: true }))
