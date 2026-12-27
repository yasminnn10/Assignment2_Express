
const express = require('express');
const movieRoutes = require('./routes/movies.routes');

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Movie API routes
app.use('/api/movies', movieRoutes);

module.exports = app;
