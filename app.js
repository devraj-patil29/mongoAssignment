const express = require('express');
const app = express();
const fineRoutes = require('./routes/fineroutes');

app.use(express.json());
app.use('/api/fines', fineRoutes);

module.exports = app;
