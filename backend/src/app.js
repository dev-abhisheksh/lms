import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import errorMiddleware from "./middleware/error.middleware.js";
import httpLogger from "./middleware/httpLogger.middleware.js";
dotenv.config();

const app = express();

// 1. Request logging
app.use(httpLogger)

// 2. Global middleware

// 3. Routes

// 4. Unknown request handling
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

// 5. Error handling
app.use(errorMiddleware);

export default app;