import express from 'express'
import { adminLogin, loginUser, registerUser } from '../controllers/userController.js'

export const userRoute = express.Router()

userRoute.post('/register', registerUser)
userRoute.post('/login', loginUser)
userRoute.post('/admin', adminLogin)


