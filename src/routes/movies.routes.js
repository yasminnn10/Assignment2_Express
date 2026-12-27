
const express = require('express');
const router = express.Router();

const movieController = require('../controllers/movies.controller');
const validateMovie = require('../middleware/validateMovie');

// GET all movies
router.get('/', movieController.getMovies);

// GET movie by ID
router.get('/:id', movieController.getMovie);

// CREATE a movie
router.post('/', validateMovie, movieController.createMovie);

// REPLACE a movie
router.put('/:id', validateMovie, movieController.replaceMovie);

// UPDATE selected fields
router.patch('/:id', validateMovie, movieController.updateMovie);

// DELETE a movie
router.delete('/:id', movieController.deleteMovie);

module.exports = router;
