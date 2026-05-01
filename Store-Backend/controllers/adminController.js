import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

// Helper to generate token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET_ADMIN, {
    expiresIn: "7d",
  });
};

// 📌 Register Admin
export const registerAdmin = async (req, res) => {
  try {
    const { name, password } = req.body;

    // check if admin exists by name
    const adminExists = await Admin.findOne({ name });
    if (adminExists) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = await Admin.create({ name, password });

    res.status(201).json({
      message: "Admin registered successfully",
      token: generateToken(admin._id),
      admin: {
        id: admin._id,
        name: admin.name,
      },
    });
  } catch (error) {
    console.error("❌ Error in registerAdmin:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// 📌 Login Admin
export const loginAdmin = async (req, res) => {
  try {
    const { name, password } = req.body;

    const admin = await Admin.findOne({ name });
    if (!admin) {
      return res.status(401).json({ message: "Invalid name or password" });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid name or password" });
    }

    res.json({
      message: "Login successful",
      token: generateToken(admin._id),
      admin: {
        id: admin._id,
        name: admin.name,
      },
    });
  } catch (error) {
    console.error("❌ Error in loginAdmin:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// 📌 Get Admin Profile (Protected)
export const getAdminProfile = async (req, res) => {
  if (!req.admin) {
    return res.status(401).json({ message: "Not authorized" });
  }
  res.json({
    message: "Admin profile data",
    admin: req.admin,
  });
};
