
const movieModel = require('../models/movies.model');

// GET /api/movies
async function getMovies(req, res) {
    const genre = req.query.genre;

    const movies = await movieModel.getAllMovies(genre);

    res.status(200).json({
        count: movies.length,
        data: movies
    });
}

// GET /api/movies/:id
async function getMovie(req, res) {
    const movie = await movieModel.getMovieById(req.params.id);

    if (!movie) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    res.status(200).json({ data: movie });
}

// POST /api/movies
async function createMovie(req, res) {
    const movie = await movieModel.createMovie(req.body);

    res.set('Location', `/api/movies/${movie.id}`);

    res.status(201).json({ data: movie });
}

// PUT /api/movies/:id
async function replaceMovie(req, res) {
    const movie = await movieModel.replaceMovie(
        req.params.id,
        req.body
    );

    if (!movie) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    res.status(200).json({ data: movie });
}

// PATCH /api/movies/:id
async function updateMovie(req, res) {
    const movie = await movieModel.updateMovie(
        req.params.id,
        req.body
    );

    if (!movie) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    res.status(200).json({ data: movie });
}

// DELETE /api/movies/:id
async function deleteMovie(req, res) {
    const deleted = await movieModel.deleteMovie(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Movie not found'
            }
        });
    }

    res.status(204).end();
}

module.exports = {
    getMovies,
    getMovie,
    createMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
};
