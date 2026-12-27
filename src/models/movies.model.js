
const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '../../data/movies.json');

const allowedFields = ['title', 'genre', 'year', 'rating'];

// Read all movies from JSON file
async function readAll() {
    try {
        const content = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(content);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.writeFile(DATA_FILE, '[]', 'utf-8');
            return [];
        }
        throw error;
    }
}

// Save movies to JSON file
async function writeAll(movies) {
    await fs.writeFile(
        DATA_FILE,
        JSON.stringify(movies, null, 2),
        'utf-8'
    );
}

// Keep only allowed movie fields
function cleanMovie(data) {
    const movie = {};

    for (const field of allowedFields) {
        if (data[field] !== undefined) {
            movie[field] = data[field];
        }
    }

    return movie;
}

// Validate movie data
function validateMovie(data, partial = false) {
    const errors = [];
    const currentYear = new Date().getFullYear();
    const requiredFields = ['title', 'genre', 'year', 'rating'];

    if (!partial) {
        for (const field of requiredFields) {
            if (data[field] === undefined) {
                errors.push(`${field} is required`);
            }
        }
    }

    if ('title' in data) {
        if (typeof data.title !== 'string' || data.title.trim() === '') {
            errors.push('title must be a non-empty string');
        }
    }

    if ('genre' in data) {
        if (typeof data.genre !== 'string' || data.genre.trim() === '') {
            errors.push('genre must be a non-empty string');
        }
    }

    if ('year' in data) {
        if (
            !Number.isInteger(data.year) ||
            data.year < 1888 ||
            data.year > currentYear
        ) {
            errors.push(`year must be an integer from 1888 to ${currentYear}`);
        }
    }

    if ('rating' in data) {
        if (
            typeof data.rating !== 'number' ||
            data.rating < 0 ||
            data.rating > 10
        ) {
            errors.push('rating must be a number from 0 to 10');
        }
    }

    return errors;
}

// Get all movies, optionally filtered by genre
async function getAllMovies(genre) {
    let movies = await readAll();

    if (genre) {
        movies = movies.filter(
            movie => movie.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    return movies;
}

// Find one movie by ID
async function getMovieById(id) {
    const movies = await readAll();
    return movies.find(movie => movie.id === id) || null;
}

// Create a new movie
async function createMovie(data) {
    const movies = await readAll();
    const now = new Date().toISOString();

    const movie = {
        id: crypto.randomUUID(),
        ...cleanMovie(data),
        createdAt: now,
        updatedAt: now
    };

    movies.push(movie);
    await writeAll(movies);

    return movie;
}

// Replace all movie fields
async function replaceMovie(id, data) {
    const movies = await readAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return null;
    }

    const oldMovie = movies[index];

    const updatedMovie = {
        id: oldMovie.id,
        ...cleanMovie(data),
        createdAt: oldMovie.createdAt,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;
    await writeAll(movies);

    return updatedMovie;
}

// Update only selected movie fields
async function updateMovie(id, data) {
    const movies = await readAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return null;
    }

    const changes = cleanMovie(data);

    const updatedMovie = {
        ...movies[index],
        ...changes,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;
    await writeAll(movies);

    return updatedMovie;
}

// Delete a movie
async function deleteMovie(id) {
    const movies = await readAll();
    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        return false;
    }

    movies.splice(index, 1);
    await writeAll(movies);

    return true;
}

module.exports = {
    getAllMovies,
    getMovieById,
    createMovie,
    replaceMovie,
    updateMovie,
    deleteMovie,
    validateMovie
};
