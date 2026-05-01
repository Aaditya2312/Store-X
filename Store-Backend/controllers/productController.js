import Product from "../models/Product.js";

// ✅ Create a new product (Admin only)
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, stock, categoryId, image, unit } = req.body;

        const product = new Product({
            name,
            description,
            price,
            stock,
            categoryId,
            image,
            unit,
        });

        const savedProduct = await product.save();
        res.status(201).json({ message: "Product created successfully", product: savedProduct });
    } catch (error) {
        res.status(500).json({ message: "Error creating product", error: error.message });
    }
};

// ✅ Get all products (Public)
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("categoryId", "name description");
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error: error.message });
    }
};

// ✅ Get single product by ID (Public)
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate("categoryId", "name description");
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: "Error fetching product", error: error.message });
    }
};

// ✅ Update product (Admin only)
export const updateProduct = async (req, res) => {
    try {
        const { name, description, price, stock, categoryId, image, unit } = req.body;

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { name, description, price, stock, categoryId, image, unit },
            { new: true }
        );

        if (!updatedProduct) return res.status(404).json({ message: "Product not found" });

        res.json({ message: "Product updated successfully", product: updatedProduct });
    } catch (error) {
        res.status(500).json({ message: "Error updating product", error: error.message });
    }
};

// ✅ Delete product (Admin only)
export const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting product", error: error.message });
    }
};
