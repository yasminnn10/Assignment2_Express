const express = require('express');

const app = express();

// Middleware for parsing JSON request bodies
app.use(express.json());

module.exports = app;