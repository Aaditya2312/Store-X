// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// export const createAuthController = (Model, jwtSecret) => {
//     return {
//         // Register
//         register: async (req, res) => {
//             try {
//                 const { name, email, password, phone } = req.body;

//                 // Check if user already exists
//                 const existing = await Model.findOne({ email });
//                 if (existing) return res.status(400).json({ message: "User already exists" });

//                 console.log("Register using secret:", jwtSecret);

//                 const token = jwt.sign({ id: doc._id }, jwtSecret, { expiresIn: "7d" });

//                 const doc = new Model({ name, email, password, phone });
//                 await doc.save();

//                 res.status(201).json({
//                     message: "Registered successfully",
//                     token,
//                     user: { id: doc._id, name: doc.name, email: doc.email }
//                 });
//             } catch (error) {
//                 res.status(500).json({ message: "Error registering", error });
//             }
//         },

//         // Login
//         login: async (req, res) => {
//             try {
//                 const { email, password } = req.body;

//                 const doc = await Model.findOne({ email });
//                 if (!doc) return res.status(400).json({ message: "Invalid credentials" });

//                 const isMatch = await bcrypt.compare(password, doc.password);
//                 if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//                 console.log("Register using secret:", jwtSecret);

//                 const token = jwt.sign({ id: doc._id }, jwtSecret, { expiresIn: "7d" });

//                 res.json({
//                     message: "Login successful",
//                     token,
//                     user: { id: doc._id, name: doc.name, email: doc.email }
//                 });
//             } catch (error) {
//                 console.error("Error in loginUser:", error.message);
//                 res.status(500).json({ message: "Error logging in", error });
//             }
//         }
//     };
// };
