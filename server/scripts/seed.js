import 'dotenv/config'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'

import User from '../models/User.js'
import Event from '../models/Event.js'

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@frigga.com').toLowerCase()
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@12345'

const inDays = (days, hour = 19) => {
    const date = new Date()
    date.setDate(date.getDate() + days)
    date.setHours(hour, 0, 0, 0)
    return date
}

const samples = [
    ['Sunset Sessions Live', 'An open-air evening of indie bands and golden-hour sets.', 'Music', 'Bandra Fort Amphitheatre, Mumbai', 7, 1200, 300],
    ['Jazz at the Gateway', 'A relaxed night of live jazz with a crowd that came to listen.', 'Music', 'NCPA, Mumbai', 21, 1800, 150],
    ['Builders Summit 2027', 'A day of talks and demos on AI, web and product engineering.', 'Tech', 'Jio World Centre, Mumbai', 14, 999, 500],
    ['Hack the Weekend', 'Team up, build something in 24 hours, and demo it on stage.', 'Tech', 'IIT Bombay, Powai', 30, 0, 200],
    ['City Derby Football Night', 'Fan zone, live screening and a packed-stadium atmosphere.', 'Sports', 'DY Patil Stadium, Navi Mumbai', 10, 650, 800],
    ['Neon Rooftop Party', 'DJs, lights and a skyline view. Dress to glow.', 'Party', 'Skyline Terrace, Lower Parel', 5, 1500, 120],
    ['New Year Countdown Bash', 'Ring in the year with live acts, food and fireworks.', 'Party', 'Marine Drive Promenade', 12, 2500, 400],
    ['The Grand Wedding Expo', 'Venues, designers and planners under one roof.', 'Wedding', 'Bombay Exhibition Centre, Goregaon', 45, 300, 600],
]

await mongoose.connect(process.env.MONGODB_URI)

let admin = await User.findOne({ email: ADMIN_EMAIL })
if (!admin) {
    admin = await User.create({
        name: 'Frigga Admin',
        email: ADMIN_EMAIL,
        password: await bcrypt.hash(ADMIN_PASSWORD, 10),
        role: 'admin'
    })
    console.log(`Created admin: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}  (change this password)`)
} else {
    console.log(`Admin already exists: ${ADMIN_EMAIL}`)
}

if ((await Event.countDocuments()) === 0) {
    await Event.insertMany(samples.map(([title, description, category, location, days, price, seats]) => ({
        title, description, category, location,
        date: inDays(days), price, totalSeats: seats, availableSeats: seats, createdBy: admin._id
    })))
    console.log(`Inserted ${samples.length} sample events`)
} else {
    console.log('Events already exist, skipping sample events')
}

await mongoose.disconnect()
