const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// 1. CREATE: Save a new inquiry
app.post("/api/inquiries", (req, res) => {
  const { name, email, message } = req.body;
  const sql = "INSERT INTO inquiries (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, name, email, message });
  });
});

// 2. READ: Get all saved inquiries
app.get("/api/inquiries", (req, res) => {
  const sql = "SELECT * FROM inquiries ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 3. UPDATE: Edit an inquiry message
app.put("/api/inquiries/:id", (req, res) => {
  const { id } = req.params;
  const { message } = req.body;
  const sql = "UPDATE inquiries SET message = ? WHERE id = ?";
  db.query(sql, [message, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: true });
  });
});

// 4. DELETE: Remove an inquiry
app.delete("/api/inquiries/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM inquiries WHERE id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: true });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
