const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// in-memory store — good enough for this assignment
let items = [
  { id: 1, name: "Wireless Headphones", price: 2999 },
  { id: 2, name: "Mechanical Keyboard", price: 4500 },
  { id: 3, name: "USB-C Hub", price: 1200 },
];

let nextId = 4;

// get all items
app.get("/api/items", (req, res) => {
  res.json(items);
});

// add a new item
app.post("/api/items", (req, res) => {
  const { name, price } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: "Item name is required" });
  }
  if (!price || isNaN(price) || Number(price) <= 0) {
    return res.status(400).json({ error: "A valid price is required" });
  }

  const newItem = {
    id: nextId++,
    name: name.trim(),
    price: parseFloat(price),
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

// edit an existing item
app.put("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;

  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  if (!name || !name.trim()) {
    return res.status(400).json({ error: "Item name is required" });
  }
  if (!price || isNaN(price) || Number(price) <= 0) {
    return res.status(400).json({ error: "A valid price is required" });
  }

  items[index] = { ...items[index], name: name.trim(), price: parseFloat(price) };
  res.json(items[index]);
});

// remove an item
app.delete("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const exists = items.some((item) => item.id === id);

  if (!exists) {
    return res.status(404).json({ error: "Item not found" });
  }

  items = items.filter((item) => item.id !== id);
  res.json({ message: "Item removed" });
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
