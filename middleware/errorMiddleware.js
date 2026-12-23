const errorMiddleware = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    if (err.name === "ValidationError") {
        statusCode = 400;
    }
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID";
    }
    res.status(statusCode).json({
        success: false,
        message: message

    });

};

module.exports = errorMiddleware;