import mongoose from "mongoose";

const eventSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, "Name is required"]
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ["Music", 'Tech', 'Sports', 'Party', 'Wedding'],
        required: true
    },
    location: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    totalSeats: {
        type: Number,
        required: true,
        min: 0
    },
    availableSeats: {
        type: Number,
        required: true,
        min: 0
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
}, {
    timestamps: true
})

const Event = mongoose.model("event", eventSchema)

export default Event