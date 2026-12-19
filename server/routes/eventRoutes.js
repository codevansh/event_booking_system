import express from 'express'

import adminOnly from '../middleware/adminMiddleware.js'
import protect from '../middleware/authMiddleware.js'
import eventController from '../controllers/eventController.js'

const eventRouter = express.Router()

eventRouter.post('/create', protect, adminOnly, eventController.createEvent)
eventRouter.get('/find', eventController.getEvents)
eventRouter.get('/find/:id', eventController.getEventById)
eventRouter.put('/update/:id', protect, adminOnly, eventController.updateEvent)
eventRouter.delete('/delete/:id', protect, adminOnly, eventController.deleteEvent)

export default eventRouter