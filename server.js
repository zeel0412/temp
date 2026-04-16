const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// EJS Setup
app.set("view engine", "ejs");

// Model
const Product = require("./models/product");

// 👉 API Routes (optional)
const productRoutes = require("./Routers/productrouter");
app.use("/api/products", productRoutes);

// 👉 EJS Route (Frontend Page)
app.get("/products-view", async (req, res) => {
  try {
    let products = await Product.find();

    if (products.length === 0) {
      await Product.insertMany([
        {
          name: "Lipstick",
          price: 499,
          brand: "Lakme",
          category: "Makeup",
          stock: 20,
        },
        {
          name: "Face Wash",
          price: 299,
          brand: "Himalaya",
          category: "Skincare",
          stock: 30,
        },
        {
          name: "Perfume",
          price: 999,
          brand: "Fogg",
          category: "Fragrance",
          stock: 10,
        },
        {
          name: "Moisturizer",
          price: 399,
          brand: "Nivea",
          category: "Skincare",
          stock: 25,
        },
      ]);
      products = await Product.find();
    }

    res.render("products", { products });
  } catch (err) {
    res.send(err);
  }
});

// 👉 Add Sample Products (optional for testing)
app.get("/add-sample", async (req, res) => {
  await Product.insertMany([
    {
      name: "Lipstick",
      price: 499,
      brand: "Lakme",
      category: "Makeup",
      stock: 20,
    },
    {
      name: "Face Wash",
      price: 299,
      brand: "Himalaya",
      category: "Skincare",
      stock: 30,
    },
    {
      name: "Perfume",
      price: 999,
      brand: "Fogg",
      category: "Fragrance",
      stock: 10,
    },
    {
      name: "Moisturizer",
      price: 399,
      brand: "Nivea",
      category: "Skincare",
      stock: 25,
    },
  ]);

  res.send("Sample products added!");
});

// DB Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Database connected"))
  .catch((err) => console.log(err));

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
