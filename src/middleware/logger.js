
function logger(req, res, next) {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;

        const timestamp = new Date().toISOString();
        const shortId = req.id.substring(0, 8);

        console.log(
            `[${timestamp}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
        );
    });

    next();
}

module.exports = logger;