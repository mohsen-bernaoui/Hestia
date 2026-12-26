/** Logs the cause and answers without leaking internal details. */
const errorHandler = (error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status || error.statusCode || 500;
    const internal = status >= 500 && !error.expose;
    if (internal) console.error(error);
    return res.status(status).json({ message: internal ? 'Something went wrong on our side.' : error.message });
};

module.exports = errorHandler;
