import userModel from "../models/userModel.js"
import validator from 'validator'
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken"

// Token creator with 1-day expiry
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' })
}

// ==========================
// LOGIN USER
// ==========================
const loginUser = async (request, response) => {
  try {
    const { email, password } = request.body

    if (!email || !password) {
      return response.status(400).json({ message: "All fields are required" })
    }

    const user = await userModel.findOne({ email })

    if (!user) {
      return response.status(404).json({ message: "User not found" })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return response.status(401).json({ message: "Invalid credentials" })
    }

    const token = createToken(user._id)

    return response.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || "user" // in case you want to handle admin later
      }
    })

  } catch (error) {
    return response.status(500).json({ message: error.message })
  }
}

// ==========================
// REGISTER USER
// ==========================
const registerUser = async (request, response) => {
  try {
    const { name, email, password } = request.body

    if (!name || !email || !password) {
      return response.status(400).json({ message: "All fields are required" })
    }

    if (!validator.isEmail(email)) {
      return response.status(400).json({ message: "Enter a valid email" })
    }

    if (password.length < 8) {
      return response.status(400).json({ message: "Password must be at least 8 characters" })
    }

    const existingEmail = await userModel.findOne({ email })
    if (existingEmail) {
      return response.status(409).json({ message: "User already exists" }) // 409 = conflict
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword
    })

    const savedUser = await newUser.save()
    const token = createToken(savedUser._id)

    return response.status(201).json({ // 201 = created
      token,
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email
      }
    })

  } catch (error) {
    return response.status(500).json({ message: error.message })
  }
}

// ==========================
// ADMIN LOGIN (Optional)
// ==========================
const adminLogin = async (request, response) => {
  try {
    const { email, password } = request.body;

    // Check credentials against environment variables
    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return response.status(401).json({ message: "Invalid admin credentials" });
    }

    // Create token for admin
    const token = jwt.sign(
      { email, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return response.status(200).json({
      message: "Admin logged in successfully",
      token,
      admin: {
        email,
        role: "admin",
      },
    });
  } catch (error) {
    return response.status(500).json({ message: error.message });
  }
};


export { loginUser, registerUser, adminLogin }
