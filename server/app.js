import express from 'express'
import cors from 'cors'


import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRoutes.js'
import eventRouter from './routes/eventRoutes.js'
import bookingRouter from './routes/bookingRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())


app.get('/health', (req, res) => {
    res.json({
        success: 200,
        msg: "Api running"
    })
})


app.use('/auth', authRouter)
app.use('/user', userRouter)
app.use('/event', eventRouter)
app.use('/booking', bookingRouter)

export default app