import express from 'express'

import userController from '../controllers/userController.js'
import protect from '../middleware/authMiddleware.js'

const userRouter = express.Router()

userRouter.get('/profile', protect, userController.getProfile)

export default userRouter