import express from 'express'
import { forgotPassword, login, resendOTP, resetPassword, signup, verfiyEmail } from '../controllers/authController.js'


const authRoutes = express.Router()

authRoutes.post("/login", login )
authRoutes.post("/signup", signup )
authRoutes.post("/verify-email", verfiyEmail )
authRoutes.post("/resend-otp", resendOTP )


authRoutes.post("/forgot-password", forgotPassword)
authRoutes.post("/reset-password", resetPassword)


export default authRoutes