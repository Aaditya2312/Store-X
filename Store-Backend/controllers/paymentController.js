import crypto from "crypto";
import getRazorpayInstance from "../config/razorpay.js";
import Order from "../models/Order.js";


// ✅ CREATE RAZORPAY ORDER
export const createRazorpayOrder = async (req, res) => {
    try {
        const razorpay = getRazorpayInstance();
        const { amount } = req.body;

        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: "receipt_" + Date.now(),
        };

        const order = await razorpay.orders.create(options);

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: "Error creating Razorpay order" });
    }
};


// ✅ VERIFY PAYMENT
export const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            orderData // 👈 frontend se bhejna
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({ message: "Invalid payment" });
        }

        // ✅ PAYMENT VERIFIED → CREATE ORDER
        const order = new Order({
            userId: req.user._id,
            products: orderData.products,
            address: orderData.address,
            paymentMethod: "ONLINE",
            paymentId: razorpay_payment_id,
            totalAmount: orderData.totalAmount,
            status: "Processing", // 🔥 paid but not delivered
        });

        const savedOrder = await order.save();

        res.json({
            success: true,
            order: savedOrder,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Payment verification failed" });
    }
};