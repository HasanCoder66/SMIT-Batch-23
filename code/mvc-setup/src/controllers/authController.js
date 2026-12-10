import User from '../models/user.js'

const login = (req, res) => {

    const {email , password} = req.body

     return res.status(200).json({
        status:"true",
        message:"user login successfully!"
    })
}


const forgotPassword = (req, res) => {

    // const {email , password} = req.body

    return res.status(200).json({
        status:"true",
        message:"user login successfully!"
    })
}


const resetPassword = (req, res) => {

    const {email , password} = req.body
}


const signup = async (req, res) => {
    try {
        const {username,email, password} = req.body;

        const user = new User(req.body)

        console.log(user);
        
        await user.save()
        
        return res.status(201).json({
            status:true,
            message:"user signup successfully!"
        })

    } catch (error) {
        console.log(error.message);
        return res.status(400).json({
            status:'false',
            message:error.message
        })
        
    }
}

export {login, forgotPassword , resetPassword, signup}