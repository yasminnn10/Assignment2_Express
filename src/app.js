
const express = require('express');
const movieRoutes = require('./routes/movies.routes');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');

const app = express();

// Request ID must run first
app.use(requestId);

// Logger must run after Request ID
app.use(logger);

// Parse JSON request bodies
app.use(express.json());

// API information
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Movie REST API',
        version: '2.0',
        endpoints: '/api/movies'
    });
});

// Movie routes
app.use('/api/movies', movieRoutes);

module.exports = app;
