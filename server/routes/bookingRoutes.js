import express from 'express'

import protect from '../middleware/authMiddleware.js'
import bookingController from '../controllers/bookingController.js'

import adminOnly from '../middleware/adminMiddleware.js'

const bookingRouter = express.Router()

bookingRouter.post('/', protect, bookingController.createBooking)
bookingRouter.get('/my-bookings', protect, bookingController.getMyBookings)
bookingRouter.delete('/:id', protect, bookingController.cancelBooking)

bookingRouter.get('/all', protect, adminOnly, bookingController.getAllBookings)
bookingRouter.get('/all/:id', protect, adminOnly, bookingController.getBookingsById)

export default bookingRouter