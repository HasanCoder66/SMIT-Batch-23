import mongoose from "mongoose";


const userShcema  = new mongoose.Schema({
    username:{
        type:String,
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    otp: String,
    otpExpiry:{
        type:Date
    },
    isEmailVerified:{
        type:Boolean,
        default :false
    },
    about:String
}, {timestamps:true})


const userModel = mongoose.model("users", userShcema);

export default userModel