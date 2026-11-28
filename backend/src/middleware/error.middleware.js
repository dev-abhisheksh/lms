import logger from "../config/logger";

const errorMiddleware = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    logger.error("Request failed", {
        method: req.method,
        url: req.originalUrl,
        statusCode,
        message: err.message,
        stack: err.stack
    });

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
        errors: err.errors || [],
        ...(process.env.NODE_ENV === "development" && {
            stack: err.stack
        })
    });
};

export default errorMiddleware;
