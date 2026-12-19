import mongoose from "mongoose";
import Event from "../models/Event.js";

const escapeRegex = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const createEvent = async (req, res) => {
    try {
        const { title, description, category, location, date, price, totalSeats } = req.body

        const availableSeats = totalSeats

        if (
            !title ||
            !description ||
            !category ||
            !location ||
            !date ||
            price === undefined ||
            price === null ||
            totalSeats === undefined ||
            totalSeats === null
        ) {
            return res.status(400).json({
                success: false,
                msg: "All fields are required for creation of a Event"
            })
        }

        if (totalSeats <= 0 || !Number.isInteger(totalSeats)) {
            return res.status(400).json({
                success: false,
                msg: "The total amount of seats can't be negative or Zero"
            })
        }

        if (!Number.isInteger(availableSeats) || availableSeats < 0 || availableSeats > totalSeats) {
            return res.status(400).json({
                success: false,
                msg: "Available seats can't be greater than total seats and also can't be negative"
            })
        }

        const eventDate = new Date(date)

        if (isNaN(eventDate.getTime())) {
            return res.status(400).json({
                success: false,
                msg: "Invalid event date"
            })
        }

        if (eventDate <= new Date()) {
            return res.status(400).json({
                success: false,
                msg: "Event date must be of the future"
            })
        }

        if (price === undefined || price === null || price < 0) {
            return res.status(400).json({
                success: false,
                msg: "Price should be there on tickets and can't be negative"
            })
        }

        const event = await Event.create({
            title,
            description,
            category,
            location,
            date: eventDate,
            price,
            totalSeats,
            availableSeats: totalSeats,
            createdBy: req.user.id
        })

        return res.status(201).json({
            success: true,
            msg: "Event created successfully",
            event
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal server error",
            error: error.message
        })
    }
}

const getEvents = async (req, res) => {
    try {
        const { search, location, sort, category } = req.query

        let filter = {}

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            }
        }

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            }
        }

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            }
        }

        let sortOptions = { date: 1 }
        if (sort === 'price_asc') {
            sortOptions = { price: 1 }
        } else if (sort === 'price_desc') {
            sortOptions = { price: -1 }
        } else if (sort === 'date_desc') {
            sortOptions = { date: -1 }
        }

        const events = await Event.find(filter).sort(sortOptions)

        return res.status(200).json({
            success: true,
            count: events.length,
            events
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const getEventById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                success: false,
                msg: "Event not found"
            })
        }
        const events = await Event.findById(req.params.id)
        if (!events) {
            return res.status(404).json({
                success: false,
                msg: "Event not found"
            })
        }
        return res.status(200).json({
            success: true,
            events
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const updateEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
        if (!event) {
            return res.status(404).json({
                success: false,
                msg: "Event not found"
            })
        }

        const { title, description, category, location, date, price, totalSeats } = req.body

        if (title !== undefined) event.title = title
        if (description !== undefined) event.description = description
        if (category !== undefined) event.category = category
        if (location !== undefined) event.location = location
        if (price !== undefined) event.price = price

        if (date !== undefined) {
            const eventDate = new Date(date)
            if (isNaN(eventDate.getTime()) || eventDate <= new Date()) {
                return res.status(400).json({
                    success: false,
                    msg: "Invalid date or event date must be of future"
                })
            }
            event.date = eventDate
        }

        if (totalSeats !== undefined) {
            if (!Number.isInteger(totalSeats) || totalSeats < 0) {
                return res.status(400).json({
                    success: false,
                    msg: "Total seats must be a positive integer"
                })
            }

            const bookedSeats = event.totalSeats - event.availableSeats

            if (totalSeats < bookedSeats) {
                return res.status(400).json({
                    success: false,
                    msg: "Total seats cannot be less than that of already booked seats"
                })
            }

            event.totalSeats = totalSeats
            event.availableSeats = totalSeats - bookedSeats
        }

        await event.save()
        return res.status(200).json({
            success: true,
            msg: "Event Updates Successfully",
            event
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
        if (!event) {
            return res.status(404).json({
                success: false,
                msg: "Event not found"
            })
        }

        await event.deleteOne()

        return res.status(200).json({
            success: true,
            msg: "Event Deleted Successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

export default { createEvent, getEvents, getEventById, updateEvent, deleteEvent }