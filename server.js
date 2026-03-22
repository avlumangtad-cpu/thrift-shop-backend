const express = require("express");
const cors = require("cors");
const app = express();

// ✅ FIXED: Use environment variable for port (Render requirement)
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const products = require("./data/product");

// ✅ REMOVED: app.use("/assets", express.static("src/assets")); 
// Frontend serves images from public/ folder

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

app.get("/", (req, res) => {
  res.json({ message: "ThriftEase API is running 🚀" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});