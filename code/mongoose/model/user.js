import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    userName : {
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true,
        minLength:[8, "password at least 8 characters"]
    },
    email :{
        type:String,
        unique:true,
        required:true
    },
    age:Number,

})


const user = mongoose.model("user", userSchema)

export default user