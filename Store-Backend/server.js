import dotenv from 'dotenv';
dotenv.config();
console.log("ENV CHECK:", process.env.RAZORPAY_KEY_ID);
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js'; // make sure this file uses export default
import userRoutes from './routes/userRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import categoryRoutes from './routes/categoryRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import paymentRoutes from './routes/paymentRoutes.js'
import cartRoutes from './routes/cartRoutes.js'


connectDB();


const app = express();

app.use(
    cors({
        origin: "http://localhost:8081",
    })
);
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/categories", categoryRoutes)
app.use("/api/products", productRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/payments", paymentRoutes)
app.use("/api/cart", cartRoutes)

app.get("/test", (req, res) => {
    res.send("Test route working");
});

app.get("/", (req, res) => {
    res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));