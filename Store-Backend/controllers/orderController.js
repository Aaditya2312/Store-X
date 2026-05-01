import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

// Create new order
// export const createOrder = async (req, res) => {
//     try {
//         const { products, paymentMethod, address } = req.body;

//         // 1. Check stock for all products & calculate total
//         let totalAmount = 0;
//         for (let item of products) {
//             const product = await Product.findById(item.productId);
//             if (!product) {
//                 return res.status(404).json({ message: `Product ${item.productId} not found` });
//             }
//             if (product.stock < item.qty) {
//                 return res.status(400).json({ message: `${product.name} is out of stock` });
//             }
//             totalAmount += product.price * item.qty;
//         }

//         // 2. If COD, reduce stock immediately
//         if (paymentMethod === "COD") {
//             for (let item of products) {
//                 const product = await Product.findById(item.productId);
//                 product.stock -= item.qty;
//                 await product.save();
//             }
//         }

//         // 3. Create Order
//         const order = new Order({
//             userId: req.user._id,
//             products,
//             address,
//             paymentMethod,
//             totalAmount,
//         });

//         const savedOrder = await order.save();

//         //Clear Cart
//         await Cart.findOneAndUpdate(
//             { userId: req.user._id },
//             { products: [] }
//         );

//         res.status(201).json({ message: "Order created successfully", order: savedOrder });
//         console.log(savedOrder)
//     } catch (error) {
//         console.error("Error creating order:", error);
//         res.status(500).json({ message: "Error creating order", error });
//     }
// };

export const createOrder = async (req, res) => {
    try {
        const { products, paymentMethod, address } = req.body;

        console.log("STEP 1: BODY", req.body);

        let totalAmount = 0;

        for (let item of products) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }

            if (product.stock < item.qty) {
                return res.status(400).json({ message: "Out of stock" });
            }

            totalAmount += product.price * item.qty;
        }

        console.log("STEP 2: TOTAL", totalAmount);

        // Create Order
        const order = new Order({
            userId: req.user._id,
            products,
            address,
            paymentMethod,
            totalAmount,
        });

        const savedOrder = await order.save();

        console.log("STEP 3: ORDER SAVED", savedOrder._id);

        // ⚠️ Wrap cart clear in try-catch
        try {
            await Cart.findOneAndUpdate(
                { userId: req.user._id },
                { products: [] }
            );
            console.log("STEP 4: CART CLEARED");
        } catch (cartError) {
            console.log("CART ERROR:", cartError);
        }

        res.status(201).json({
            message: "Order created successfully",
            order: savedOrder,
        });

    } catch (error) {
        console.error("FINAL ERROR:", error);
        res.status(500).json({ message: "Error creating order" });
    }
};

// Get all orders (Admin)
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("userId", "name email")
            .populate("products.productId", "name price");
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders", error });
    }
};

// Get user’s own orders
export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id })
            .populate("products.productId", "name price").sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching my orders", error });
    }
};

export const cancelOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Only owner can cancel
        if (order.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        // Only Pending orders can be cancelled
        if (order.status !== "Pending") {
            return res.status(400).json({
                message: "Order cannot be cancelled at this stage"
            });
        }

        order.status = "Cancelled";
        await order.save();

        res.json({ message: "Order cancelled successfully", order });

    } catch (error) {
        res.status(500).json({ message: "Error cancelling order" });
    }
};

// Update order status (Admin only)
export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);

        if (!order) return res.status(404).json({ message: "Order not found" });

        order.status = status || order.status;
        await order.save();

        res.json({ message: "Order updated", order });
    } catch (error) {
        res.status(500).json({ message: "Error updating order", error });
    }
};
