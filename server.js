const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Product = require("./models/Product");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://shiravanidoss2006_db_user:abc12345@taskmanagercluster.gdy6gxl.mongodb.net/ecommerce")
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.log(err));


app.post("/add-product", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.send("Product added ✅");
});

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.get("/add-test", async (req, res) => {
  const products = [
  {
    name: "T-shirt",
    price: 500,
    image: "https://via.placeholder.com/150",
    description: "Cool T-shirt",
    category: "Clothes"
  },
  {
    name: "Shoes",
    price: 1200,
    image: "https://via.placeholder.com/150",
    description: "Running shoes",
    category: "Clothes"
  },
  {
    name: "Watch",
    price: 2000,
    image: "https://via.placeholder.com/150",
    description: "Smart watch",
    category: "Electronics"
  },
  {
    name: "Mobile",
    price: 15000,
    image: "https://via.placeholder.com/150",
    description: "Android phone",
    category: "Electronics"
  }
];

  await Product.insertMany(products);
  res.send("Multiple products added ✅");
});

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});