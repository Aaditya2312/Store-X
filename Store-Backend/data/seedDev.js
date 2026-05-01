import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "../models/ProductCategory.js";
import Product from "../models/Product.js";

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Mongo Connected");

    // 🔴 Clear old data
    await Product.deleteMany();
    await Category.deleteMany();

    // -------------------------
    // 1️⃣ CREATE CATEGORIES
    // -------------------------
    const categories = await Category.insertMany([
      {
        name: "Grocery & Kitchen",
        description: "Kitchen daily essentials",
        image:
          "https://media.istockphoto.com/id/499805776/photo/shopping-bag-with-groceries-on-kitchen-countertop.jpg?s=612x612&w=0&k=20&c=Jzx_WZNue1E93DB-jxzx3e2Y7wPAZO5mLgrOvkkttBI=",
      },
      {
        name: "Snacks & Drinks",
        description: "Chips, cold drinks, snacks",
        image:
          "https://www.kindpng.com/picc/m/41-411184_snacks-and-drinks-png-transparent-png.png",
      },
      {
        name: "Daily Essentials",
        description: "Daily hygiene products",
        image:
          "https://www.shutterstock.com/image-photo/bright-playful-scene-opened-blue-600nw-2642043075.jpg",
      },
      {
        name: "Personal Care",
        description: "Personal care products",
        image:
          "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd",
      },
    ]);
    console.log("Inserted categories:", categories);

    const getCatId = (name) =>
      categories.find((c) => c.name === name)._id;

    // -------------------------
    // 2️⃣ CREATE PRODUCTS
    // -------------------------
    await Product.insertMany([
      {
        name: "Basmati Rice",
        description: "Premium long grain rice",
        price: 620,
        stock: 100,
        categoryId: getCatId("Grocery & Kitchen"),
        image:
          "https://img.freepik.com/free-photo/top-view-raw-rice-inside-plate-dark-desk_179666-27235.jpg",
        unit: "kg",
      },
      {
        name: "Cooking Oil",
        description: "Refined vegetable oil",
        price: 180,
        stock: 100,
        categoryId: getCatId("Grocery & Kitchen"),
        image:
          "https://shop.tirupatioils.com/wp-content/uploads/2025/12/vegetable-cooking-oil.png",
        unit: "liter",
      },
      {
        name: "Flour",
        description: "Fine wheat flour",
        price: 300,
        stock: 100,
        categoryId: getCatId("Grocery & Kitchen"),
        image:
          "https://cdn.britannica.com/68/246668-050-0BBB436B/burlap-sack-of-flour-with-wheat.jpg",
        unit: "kg",
      },
      {
        name: "Potato Chips",
        description: "Crunchy salted chips",
        price: 50,
        stock: 200,
        categoryId: getCatId("Snacks & Drinks"),
        image:
          "https://www.shutterstock.com/image-photo/crispy-potato-chips-golden-crunchy-260nw-2592397643.jpg",
        unit: "packet",
      },
      {
        name: "Soft Drink",
        description: "Chilled soft drink",
        price: 40,
        stock: 200,
        categoryId: getCatId("Snacks & Drinks"),
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg17QOt-YlNG3dbzpDElDHMAzEfJJNJfFZmw&s",
        unit: "piece",
      },
      {
        name: "Bath Soap",
        description: "Refreshing bath soap",
        price: 60,
        stock: 150,
        categoryId: getCatId("Daily Essentials"),
        image:
          "https://img500.exportersindia.com/product_images/bc-500/dir_138/4125539/bath-soaps-1489051331-2749546.jpeg",
        unit: "piece",
      },
      {
        name: "Toothpaste",
        description: "Whitening toothpaste",
        price: 110,
        stock: 150,
        categoryId: getCatId("Daily Essentials"),
        image:
          "https://media-cldnry.s-nbcnews.com/image/upload/t_nbcnews-fp-1024-512,f_auto,q_auto:best/newscms/2023_12/3599096/230320-toothpaste-kb-2x1.jpg",
        unit: "piece",
      },
    ]);

    console.log("🎉 Database Seeded Successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();