
const movieModel = require('../models/movies.model');

function validateMovie(req, res, next) {
    const data = req.body;

    // Check that request body is an object
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Request body must be a JSON object'
            }
        });
    }

    // Check for unsupported fields
    const allowedFields = ['title', 'genre', 'year', 'rating'];

    const invalidFields = Object.keys(data).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            error: {
                status: 400,
                message: `Unsupported fields: ${invalidFields.join(', ')}`
            }
        });
    }

    // PATCH must contain at least one field
    if (req.method === 'PATCH' && Object.keys(data).length === 0) {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'PATCH body cannot be empty'
            }
        });
    }

    // Validate movie data
    const isPartial = req.method === 'PATCH';
    const errors = movieModel.validateMovie(data, isPartial);

    if (errors.length > 0) {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    next();
}

module.exports = validateMovie;
