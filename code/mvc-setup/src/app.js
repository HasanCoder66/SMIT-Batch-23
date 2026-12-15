import express from 'express';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import connectDB from './db/connect.js';
import dotenv from 'dotenv'
import dns from "node:dns"


dns.setServers(["1.1.1.1", "4.4.4.4"])
dotenv.config()

const app = express()
const port = 3000

app.use(express.json())
app.get('/api/health', (req, res) => {
  res.send('health is good!')
})


app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)


// bilkul last maiii

// error middleware 
app.use((err, req, res, next) => {

  console.log("error laraha hon kahi se -->",err.message);
  // if(err == "email is required"){
  //   return res.status(400).json({
  //     status:false,
  //     message : err
  //   })
  // }
  const error = err.message || "bad request"; 
  const statusCode = err.statusCode || 500

  return res.status(statusCode).json({
    status:false,
    message:error
  })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
  connectDB()

})


