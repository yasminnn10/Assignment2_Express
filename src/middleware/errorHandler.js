
function errorHandler(err, req, res, next) {
    const status = err.status || err.statusCode || 500;

    console.error(`[ERROR] ${req.id}:`, err.message);

    res.status(status).json({
        error: {
            status: status,
            message: status >= 500
                ? 'Internal Server Error'
                : err.message
        }
    });
}

module.exports = errorHandler;