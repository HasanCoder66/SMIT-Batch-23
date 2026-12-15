import { successResponse } from "../handler/successResponse.js";
import User from "../models/user.js";
import jwt from "jsonwebtoken";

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

    if (user) {
      if (user.password != password) {
        throw new Error("invalid password");
      }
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

    console.log(user);

    await user.save();

    return res.status(201).json({
      status: true,
      message: "user signup successfully!",
    });
  } catch (error) {
    console.log(error.message);
    return res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
};

export { login, forgotPassword, resetPassword, signup };
