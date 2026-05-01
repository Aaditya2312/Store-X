import express from "express";
import {
    cancelOrder,
    createOrder,
    getAllOrders,
    getMyOrders,
    updateOrderStatus,
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";
import { protectAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// User routes
router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders);
router.put("/cancel/:id", protect, cancelOrder);

// Admin routes
router.get("/", protectAdmin, getAllOrders);
router.put("/:id", protectAdmin, updateOrderStatus);

export default router;
