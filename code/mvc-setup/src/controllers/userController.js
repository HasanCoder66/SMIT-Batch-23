import User from '../models/user.js'

const getSingleUser = async (req, res) => {

  const query = req.query
  console.log(query);
  

  const limit = query.limit || 10
  const page = query.page   || 1     // --> 2   11 -- 20

  const skip = ( page - 1) * limit
  // const myQuery = {
  //   $or : [{name:query.name} , {email : query.email}]
  // }

  // console.log(query.name , query.email);
  

  try {
    const findUser =  await User.find().limit(limit).skip(skip)
    return res.status(200).json({
      status: "true",
      message: "fetch user successfully!",
         data:findUser
    });


  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
   
    });
  }
};




const getAllUsers = async (req, res) => {
  try {

    const allUsers = await User.find();

    return res.status(200).json({
      status: "true",
      message: "fetch user successfully!",
      data:allUsers
    });

    
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};


const updateUser = async (req, res) => {
  try {

  const updateDetails = req.body;
    const username = req.params.username

    const user = await User.findOne({username:username})

    if(user){

        user.about = req.body.about;
        
        await user.save()
    }

    return res.status(200).json({
      status: "true",
      message: "update user successfully!",
      data:user
    });


  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

export { getAllUsers, getSingleUser, updateUser };
