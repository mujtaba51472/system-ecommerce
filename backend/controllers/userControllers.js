import User from "../models/userModels.js";
import bcrypt from "bcrypt";

export const registerUser = async (req, res) => {
  const { username, email, password, role } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already in use" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashedPassword, role });
    await user.save();
    res.status(201).json({
      message: "User registered successfully",
      data: {
        username,
        email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    req.session.userId = user._id; // Store user ID in session
    req.session.UserRole = user.role; // Store user role in session

    res.status(200).json({
      message: "Login successful",
      data: {
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
export const logoutUser = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Could not log out. Please try again." });
    }
    res.clearCookie("connect.sid"); // clear the session cookie
    res.status(200).json({ message: "Logout successful" });
  });
};
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Exclude passwords
    res.status(200).json({ data: users });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
