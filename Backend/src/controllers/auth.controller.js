import bcrypt from "bcryptjs"
import User from "../models/User.js"
import generateToken from "../utils/generateToken.js"

export const registerUser = async (req, res) => {

  try {

    const { name, email, password } = req.body

    const existingUser = await User.findOne({ email })

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "User already exists"
      })

    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    })

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}

export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body

    const user = await User.findOne({ email })

    if (!user) {

      return res.status(400).json({
        success: false,
        message: "Invalid credentials"
      })

    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {

      return res.status(400).json({
        success: false,
        message: "Invalid credentials"
      })

    }

    res.json({
      success: true,
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}

export const getProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user._id).select("-password")

    res.json({
      success: true,
      user
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}