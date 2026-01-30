const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all ingredients
router.get('/', (req, res) => {
  db.query('SELECT * FROM ingredients', (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(results);
  });
});

module.exports = router;

// POST new ingredient
router.post('/', (req, res) => {
  const { name, category, unit } = req.body;

  const sql = 'INSERT INTO ingredients (name, category, unit) VALUES (?, ?, ?)';
  db.query(sql, [name, category, unit], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Ingredient added', id: result.insertId });
  });
});
