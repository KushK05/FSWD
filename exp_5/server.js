const express = require("express");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "Exp 5 server is running" });
});

app.get("/hello", (req, res) => {
  const name = req.query.name || "Guest";
  res.json({ message: `Hello, ${name}!` });
});

app.post("/echo", (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    const err = new Error("Request body cannot be empty");
    err.status = 400;
    return next(err);
  }

  res.status(201).json({ received: req.body });
});

app.get("/error", (req, res, next) => {
  const err = new Error("Sample server error");
  err.status = 500;
  next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
