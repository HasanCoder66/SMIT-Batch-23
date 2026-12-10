import express from 'express';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import connectDB from './db/connect.js';
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = 3000

app.use(express.json())
app.get('/api/health', (req, res) => {
  res.send('health is good!')
})


app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
  connectDB()

})