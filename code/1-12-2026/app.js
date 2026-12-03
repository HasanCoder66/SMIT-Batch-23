import bodyParser from 'body-parser';
import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';


dotenv.config()


const app = express()

// middlewares -->
app.use(express.json());
app.use(morgan('tiny'))

const PORT = process.env.PORT || 6500

app.use((req, res, next) => {
    console.log("meri request middlware 2 mai agaye");
    
    next()
})

app.use((req, res, next) => {
    // req.requestTime = new Date().toISOString()
    console.log("meri request middlware 3 mai agaye");
    next()
})

let userArr = [
     {
            city: "Karachi",
            countr: "Pakistan",
            firstName: "Ahsan",
            gender: "male",
            jobTitle: "Full Stack Developer",
            lastName: "Ashraf",
            userName: "ahsan",
            id: 1
        },
     {
            city: "Karachi",
            countr: "Pakistan",
            firstName: "Hasan",
            gender: "male",
            jobTitle: "Full Stack Developer",
            lastName: "Ashraf",
            userName: "hasanashraf",
            id: 2
        },
     {
            city: "Karachi",
            countr: "Pakistan",
            firstName: "Ali",
            gender: "male",
            jobTitle: "Full Stack Developer",
            lastName: "Ashraf",
            userName: "ali",
            id: 3
        },
];

// test 
app.get("/", (req , res) => {

    res.status(200).json({
        status:"true",
        message:"welcome to shop",
        // time: req.requestTime
    })
})

// update user api
app.put("/users/:id", (req, res) => {

    const id  = req.params.id   // {id : }
    console.log("id -->", id);

    console.log("req body -->", req.body);
    
    
    userArr = userArr.map((user) => {

    if(user.id == id){
        console.log("if condition true haii");
        
        return user = req.body
    }

    return user
})
    
    res.status(200).json({
        status:"true",
        message:"user updated successfully!"
    })
})


// delete user api
app.delete("/users/:id", (req, res) => {

    const id = req.params.id;

   userArr = userArr.filter((user) => user.id != id);
    res.status(200).json({
        status:"true",
        message:"user deleted successfully!"
    })
})


// add user api
app.post("/users", (req, res) => {

    const body = req.body;
    
    userArr.push(body)
    res.status(200).json({
        status:"true",
        message:"user add successfully!"
    })
})


// get all user api
app.get("/users", (req, res) => {

    res.status(200).json({
        status:"true",
        message:"users retrieve successfully!",
        data:userArr
    })
})



// app.get("/shoes", (req , res) => {

//     res.status(200).send("yelo jooty")
// })


// app.get("/clothes", (req , res) => {

//     res.status(200).json({
//     status:"true",
//     message:"yelo kapry"
//     })
// })
 

app.listen(PORT, () =>{
    console.log("server is listening on port " + PORT);
    
})