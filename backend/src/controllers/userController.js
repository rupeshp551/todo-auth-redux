import User from "../models/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
import verifyEmail from "../emailVerify/verifyEmail.js";
import Session from "../models/sessionSchema.js";

export const registerUser = async(req, res) => {
  try {
    const { username, email, password } = req.body;
    
    const exists = await User.findOne({ email });

    if(exists) {
      return res.status(400).json({
          success: "False",
          message: "User is already registered"
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });

    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "5m"
    });

    user.token = token;
    await user.save();

    verifyEmail(email, token);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user
    })

  } catch (error) {
    return res.status(500).json({
      sucess: false,
      message: error.message
    })
  }
};

export const login = async(req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if(!user) {
      return res.status(401).json({
        sucess: false,
        message: "User not registered"
      })
    }

    const passwordCheck = await bcrypt.compare(password, user.password);

    if(passwordCheck === false){
      return res.status(401).json({
        sucess: false,
        message: "Invalid password"
      })
    }
    else if(passwordCheck === true && !user.isVerified) {
      return res.status(401).json({
        sucess: false,
        message: "User must be verified before login"
      })
    }
    else{
      const sessionExists = await Session.findOneAndDelete({ userId: user._id });

      const session = await Session.create({
        userId: user._id
      });

      const accessToken = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
        expiresIn: "10d"
      })

      const refreshToken = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
        expiresIn: "30d"
      })

      user.isLoggedin = true;
      await user.save();

      return res.status(200).json({
        sucess: true,
        message: "User logged in successfully",
        accessToken: accessToken,
        refreshToken: refreshToken,
        data: user
      })
    }

  } catch (error) {
    return res.status(500).json({
      sucess: false,
      message: error.message
    })
  }
}

export const logout = async(req, res) => {
  try {
    const existing = await Session.findOne({ userId: req.userId });

    const user = await User.findById({ _id: req.userId });

    if(existing) {
        await Session.findOneAndDelete({ userId: req.userId });
        user.isLoggedin = false;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Session successfully ended",
        });
    }
    else {
        return res.status(404).json({
            success: false,
            message: "User had no session",
        });
    }

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}