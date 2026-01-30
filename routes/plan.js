const express = require('express');
const router = express.Router();
const db = require('../db');

/**
 * POST /plan/generate
 * Body: { "budget": number }
 */
router.post('/generate', (req, res) => {
  const { budget } = req.body;

  // validation
  if (!budget || budget <= 0) {
    return res.status(400).json({ error: 'Invalid budget' });
  }

  const DAYS = 30;
  const dailyBudget = budget / DAYS;

  db.query(
    `
    SELECT 
      i.id_ingredient,
      i.name,
      i.unit,
      p.price_per_unit,
      ROUND(? / p.price_per_unit, 2) AS quantity,
      ROUND(p.price_per_unit * (? / p.price_per_unit), 2) AS total_price
    FROM ingredient_prices p
    JOIN ingredients i 
      ON p.id_ingredient = i.id_ingredient
    WHERE p.price_per_unit <= ?
    ORDER BY p.price_per_unit ASC
    LIMIT 5
    `,
    [dailyBudget, dailyBudget, dailyBudget],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      // total of the shopping list
      const totalDailyCost = results.reduce(
        (sum, item) => sum + Number(item.total_price),
        0
      );

      res.json({
        monthly_budget: budget,
        daily_budget: Number(dailyBudget.toFixed(2)),
        items_count: results.length,
        total_daily_cost: Number(totalDailyCost.toFixed(2)),
        shopping_list: results
      });
    }
  );
});

module.exports = router;
