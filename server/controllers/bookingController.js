import mongoose from 'mongoose'
import Booking from '../models/Booking.js'
import Event from '../models/Event.js'

const createBooking = async (req, res) => {
    try {
        const { bookedFor, tickets } = req.body
        const userId = req.user.id

        if (!Number.isInteger(tickets) || tickets <= 0) {
            return res.status(400).json({
                success: false,
                msg: "Tickets must be a positive integer"
            })
        }

        if (!mongoose.isValidObjectId(bookedFor)) {
            return res.status(400).json({
                success: false,
                msg: "A valid event is required"
            })
        }

        const event = await Event.findById(req.body.bookedFor)

        if (!event) {
            return res.status(404).json({
                success: false,
                msg: "Event Not found"
            })
        }

        if (event.date <= new Date()) {
            return res.status(400).json({
                success: false,
                msg: "Date of this event has passed or is already started"
            })
        }

        const totalPrice = event.price * tickets
        const updatedEvent = await Event.findOneAndUpdate({
            _id: bookedFor,
            availableSeats: { $gte: tickets }
        }, {
            $inc: { availableSeats: -tickets }
        }, {
            new: true
        })

        if (!updatedEvent) {
            return res.status(400).json({
                success: false,
                msg: "No tickets available"
            })
        }

        try {
            const booking = await Booking.create({
                bookedBy: userId,
                bookedFor,
                tickets,
                ticketPrice: event.price,
                totalPrice
            })
            return res.status(200).json({
                success: true,
                msg: "Booking Successful",
                booking,
                availableSeats: updatedEvent.availableSeats
            })
        } catch (error) {
            await Event.updateOne(
                { _id: bookedFor },
                { $inc: { availableSeats: tickets } }
            )
            throw error
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const getMyBookings = async (req, res) => {
    try {
        const userId = req.user.id
        const bookings = await Booking.find({ bookedBy: userId }).populate('bookedFor').sort({ createdAt: -1 })

        return res.status(200).json({
            success: true,
            bookings
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const cancelBooking = async (req, res) => {
    try {
        const { ticketsToCancel } = req.body
        const bookingId = req.params.id
        const userId = req.user.id

        if (!Number.isInteger(ticketsToCancel) || ticketsToCancel <= 0) {
            return res.status(400).json({
                success: false,
                msg: "Tickets must be in positive number"
            })
        }

        const booking = await Booking.findOne({
            _id: bookingId,
            bookedBy: userId
        })

        if (!booking) {
            return res.status(404).json({
                success: false,
                msg: "User has no bookings in this event"
            })
        }

        if (booking.status === 'cancelled') {
            return res.status(404).json({
                success: false,
                msg: "Booking from this event is already cancelled"
            })
        }

        if (ticketsToCancel > booking.tickets) {
            return res.status(400).json({
                success: false,
                msg: `Ticket(s) cancelling can't be more than booked ticket(s). You only have ${booking.tickets} tickets remaining`
            })
        }

        booking.tickets -= ticketsToCancel
        booking.cancelledTickets += ticketsToCancel
        booking.totalPrice = booking.tickets * booking.ticketPrice

        if (booking.tickets === 0) {
            booking.status = 'cancelled'
        }

        await booking.save()
        await Event.findByIdAndUpdate(
            booking.bookedFor,
            { $inc: { availableSeats: ticketsToCancel } }
        )
        return res.status(200).json({
            success: true,
            msg: "Tickets cancelled successfully",
            booking
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal server error",
            error: error.message
        })
    }
}

const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('bookedBy', 'name email').populate('bookedFor').sort({ createdAt: -1 })

        return res.status(200).json({
            success: true,
            count: bookings.length,
            bookings
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal server error",
            error: error.message
        })
    }
}

const getBookingsById = async (req, res) => {
    try {
        const booking = mongoose.isValidObjectId(req.params.id)
            ? await Booking.findById(req.params.id).populate('bookedBy', 'name email').populate('bookedFor')
            : null

        if (!booking) {
            return res.status(404).json({
                success: false,
                msg: "Booking not found"
            })
        }

        return res.status(200).json({
            success: true,
            booking
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal server error",
            error: error.message
        })
    }
}

export default { createBooking, getMyBookings, cancelBooking, getAllBookings, getBookingsById }