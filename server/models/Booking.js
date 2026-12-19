import mongoose from "mongoose";

const bookingSchema = mongoose.Schema({
    bookedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    bookedFor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "event",
        required: true
    },
    tickets: {
        type: Number,
        required: true,
        min: 0
    },
    ticketPrice: {
        type: Number,
        required: true,
        min: 0
    },
    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: ['confirmed', 'cancelled'],
        default: 'confirmed'
    },
    cancelledTickets: {
        type: Number,
        default: 0,
        min: 0
    }
}, {
    timestamps: true
})

const Booking = mongoose.model('booking', bookingSchema)
export default Booking