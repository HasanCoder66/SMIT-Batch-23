import { successResponse } from "../handler/successResponse.js";
import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { sendEmailOTP } from "../services/sendEmail.js";
import { v4 as uuidv4 } from 'uuid';

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      throw new Error("email is required", 404);
    }

    if (password.length < 8) {
      throw new Error("password at least 8 characters", 404);
    }

    const user = await User.findOne({ email: email });

    if (!user) {
      throw new Error("user not found");
    }

   const isMatch = await bcrypt.compare(req.body.password, user.password)
   console.log("is match --> password |",isMatch);
   

    
      if (!isMatch) {
        throw new Error("invalid password");
      }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET_KEY,
      {expiresIn: process.env.EXPIRES_IN}
    );

    successResponse(200, true, "user login successfully", user, token, res);
  } catch (error) {
    next(error);
  }
};

const forgotPassword = (req, res) => {
  // const {email , password} = req.body

  return res.status(200).json({
    status: "true",
    message: "user login successfully!",
  });
};

const resetPassword = (req, res) => {
  const { email, password } = req.body;
};

const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const user = new User(req.body);

  
    const hashPass =  await bcrypt.hash(req.body.password, 10);
    console.log("hash -->", hashPass);

    const otp = uuidv4().slice(0,5)
    console.log(otp);
  
    const otpExpiry = new Date().getTime() + 60000

    console.log("otp expirty time -->", otpExpiry);
    
    
  const emailMessage = await sendEmailOTP(req.body.email, otp)   // mail , otp
  console.log("email message -->",emailMessage);
  


    user.otp = otp
    user.otpExpiry = otpExpiry
    user.password = hashPass
    await user.save();

    return res.status(201).json({
      status: true,
      message: `user signup successfully! and ${emailMessage}`,
    });

  } catch (error) {
    console.log(error.message);
    return res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
};

const verfiyEmail = async (req, res, next) => {
  try {
    const {email, otp} = req.body;

    if(!email || !otp){
      throw new Error("all fields are required!")
    }

    const user = await User.findOne({email : email});

    if(!user){
      throw new Error("invalid email")
    }

    // console.log("time condition --> ",user.otpExpiry > Date.now());
    


    if(user.otpExpiry > Date.now()){

      if(user.otp == req.body.otp){

        user.isEmailVerified = true
        user.otp = null
        user.otpExpiry = null
        user.save()
        successResponse(200, true, "otp has verified", null, undefined, res)
      }else{
        throw new Error("wrong otp ")

      }
    }else{
      throw new Error("otp has expired")
    }

    return successResponse(200, true, "email verfied successfully", null, null, res)

  } catch (error) {
    next(error.message)
  }
}



const resendOTP = async (req, res, next) => {
  try {
    const {email} = req.body;

    if(!email){
      throw new Error("email is required!")
    }

    const user = await User.findOne({email : email});

    if(!user){
      throw new Error("invalid email")
    }

    // console.log("time condition --> ",user.otpExpiry > Date.now());
      const otp = uuidv4().slice(0,5)
    console.log(otp);
  
    const otpExpiry = new Date().getTime() + 60000

    console.log("otp expirty time -->", otpExpiry);


    await sendEmailOTP(req.body.email, otp)

    user.otp = otp
    user.otpExpiry = otpExpiry
    await user.save();

    return successResponse(200, true, "resend OTP successfully", null, null, res)

  } catch (error) {
    next(error.message)
  }
}

export { login, forgotPassword, resetPassword, signup, verfiyEmail, resendOTP };
