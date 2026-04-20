const express = require("express");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

let products = [
  { id: 1, name: "Notebook", quantity: 20 },
  { id: 2, name: "Pen", quantity: 50 }
];
let nextId = 3;

function validateProduct(req, res, next) {
  const { name, quantity } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "name is required" });
  }

  if (typeof quantity !== "number" || quantity < 0) {
    return res.status(400).json({ error: "quantity must be a non-negative number" });
  }

  next();
}

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

app.post("/products", validateProduct, (req, res) => {
  const newProduct = {
    id: nextId++,
    name: req.body.name.trim(),
    quantity: req.body.quantity
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put("/products/:id", validateProduct, (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  products[index] = {
    id,
    name: req.body.name.trim(),
    quantity: req.body.quantity
  };

  res.json(products[index]);
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const deleted = products[index];
  products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message || "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
