import Cart from "../models/Cart.js";

// ➤ Add item to cart
export const addToCart = async (req, res) => {
    try {
        const { productId, qty } = req.body;

        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            // If cart doesn't exist → create new one
            cart = new Cart({
                userId: req.user._id,
                products: [{ productId, qty }],
            });
        } else {
            // If cart exists → check if product already there
            const productIndex = cart.products.findIndex(
                (p) => p.productId.toString() === productId
            );

            if (productIndex > -1) {
                // Increase quantity
                cart.products[productIndex].qty += qty;
            } else {
                // Add new product
                cart.products.push({ productId, qty });
            }
        }

        await cart.save();
        res.status(201).json({ message: "Product added to cart", cart });
    } catch (error) {
        res.status(500).json({ message: "Error adding to cart", error });
    }
};

// ➤ Get logged-in user's cart
export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id }).populate(
            "products.productId",
            "name price image"
        );

        if (!cart) return res.json({ message: "Cart is empty" });

        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: "Error fetching cart", error });
    }
};

// ➤ Remove item from cart
export const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.body;

        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) return res.status(404).json({ message: "Cart not found" });

        cart.products = cart.products.filter(
            (p) => p.productId.toString() !== productId
        );

        await cart.save();
        res.json({ message: "Product removed from cart", cart });
    } catch (error) {
        res.status(500).json({ message: "Error removing from cart", error });
    }
};
