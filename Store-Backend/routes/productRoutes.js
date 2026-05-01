import express from "express";
import {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";   // user middleware
import { protectAdmin } from "../middleware/adminMiddleware.js"; // admin middleware

const router = express.Router();

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

router.get("/", (req, res) => {
    console.log("Products route hit");
    res.send("Products working");
});

// Admin protected routes
router.post("/", protectAdmin, createProduct);
router.put("/:id", protectAdmin, updateProduct);
router.delete("/:id", protectAdmin, deleteProduct);

export default router;
