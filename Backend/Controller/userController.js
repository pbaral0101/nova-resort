// Controller/userController.js
import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  const { username, email, password, avatar } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: `${username || email} already exists` });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
      "profile.avatar": avatar || null,
    });

    // Response (exclude password)
    const userResponse = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      avatar: newUser.profile?.avatar,
      createdAt: newUser.createdAt,
      updatedAt: newUser.updatedAt,
    };

    res.status(201).json({
      message: "User registered successfully",
      data: userResponse,
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body; // Changed from username to email

  try {
    // Check if user exists by email (since frontend uses email)
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" }); // Consistent message format
    }

    // Check if the user's password is correct
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" }); // Consistent message format
    }

    // Generate JWT token
    const age = 1000 * 60 * 60 * 24 * 7; // 1 week

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.profile?.avatar, // Fixed: access avatar from profile
        role: user.role, // Include role in token
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: age }
    );

    // Create user info object (consistent with register response)
    const userInfo = {
      _id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.profile?.avatar, // Fixed: access avatar from profile
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res
      .cookie("token", token, {
        httpOnly: true,
        // secure: process.env.NODE_ENV === 'production', // better approach
        maxAge: age,
        sameSite: "strict",
      })
      .status(200)
      .json({
        message: "Login successful",
        user: userInfo, // Consistent structure with register
        token: token, // Also send token in response for mobile apps
      });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" }); // Consistent message format
  }
};
