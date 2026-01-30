const express = require('express');
const app = express();

app.use(express.json());
const ingredientsRoutes = require('./routes/ingredients');
app.use('/ingredients', ingredientsRoutes);
app.use(require('cors')());

const planRoutes = require('./routes/plan');
app.use('/plan', planRoutes);

app.get('/', (req, res) => {
  res.send('Food Planner API running');
});

app.listen(3000, () => {
  console.log('API running on http://localhost:3000');
});



