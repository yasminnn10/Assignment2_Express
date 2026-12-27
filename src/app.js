
const express = require('express');
const movieRoutes = require('./routes/movies.routes');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Request ID
app.use(requestId);

// Logger
app.use(logger);

// Parse JSON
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

// Handle unknown routes
app.use(notFound);

// Central error handler
app.use(errorHandler);

module.exports = app;
