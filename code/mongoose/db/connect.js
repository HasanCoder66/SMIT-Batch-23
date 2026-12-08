import mongoose from "mongoose"

const connectDB = async () => {
  console.log(process.env.MONGO_URI);
  
  try {
     await mongoose.connect(process.env.MONGO_URI)
     console.log("DB Connected!");
     
  } catch (error) {
    console.log(error.message);
    
  }
}

export default connectDB