import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone, address, pincode } = req.body;

        // check duplicate
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "User already exists" });
        }
        // console.log("Register using secret:", jwtSecret);

        const user = new User({
            name, email, password, phone, address: [
                {
                    address: address,
                    pincode: pincode
                }
            ]
        });
        await user.save();

        // console.log("Register using secret:", process.env.JWT_SECRET_USER);

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_USER, { expiresIn: "7d" })

        res.status(201).json({
            message: "Registered successfully",
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        console.error("Error in register:", error);
        res.status(500).json({ message: "Error registering", error });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_USER, { expiresIn: "7d" });

        // console.log("Login using secret:", process.env.JWT_SECRET_USER);

        res.json({
            message: "Login successful",
            token,
            user: { _id: user._id, name: user.name, email: user.email, phone: user.phone, address: user.address }
        });
    } catch (error) {
        console.error("Error in login:", error);
        res.status(500).json({ message: "Error logging in", error });
    }
};
