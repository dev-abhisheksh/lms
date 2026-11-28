
import logger from "../config/logger.js";

const errorMiddleware = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    const logDetails = {
        method: req.method,
        url: req.originalUrl,
        statusCode,
        message: err.message
    };

    if (statusCode >= 500) {
        logger.error("Server error", {
            ...logDetails,
            stack: err.stack
        });
    } else {
        logger.warn("Client error", logDetails);
    }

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
