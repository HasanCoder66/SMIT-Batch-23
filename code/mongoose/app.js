import express from 'express'
import connectDB from './db/connect.js'
import dotenv from 'dotenv'
import User from './model/user.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3000

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post("/signup", async (req, res) => {
 const body = req.body;
    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\$/

    if(emailRegex.test(body.email)){
        console.log("meri sahi email regext condition true hai...");
        
    }

    if(!emailRegex.test(body.email)){
        console.log("meri galat email..");
        return res.status(400).json({
            status:"false",
         message: "please enter a valid email.."
        })
        
    }

   
    
    try {
        
        const dummyData = {
            userName : body.userName,
            email :body.email,
            password: body.password
        }

        const user = new User(dummyData)

        await user.save()

       return res.status(200).json({
            status:"true",
            message:"user add successfully!"
        })

    } catch (error) {
        if(error.message == "E11000 duplicate key error collection: test.users index: userName_ dup key: { userName: \"hasan\" }"){
            return res.status(400).json({
            status:"false",
            message:"duplicate username"
        })
        }
        return res.status(400).json({
            status:"false",
            message:error.message
        })
    }
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  connectDB()
})