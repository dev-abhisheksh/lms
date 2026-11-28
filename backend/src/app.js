import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import errorMiddleware from "./middleware/error.middleware.js";

dotenv.config();

const app = express();

import logger from "./config/logger.js";

logger.info("Server started successfully");
logger.warn("This is a warning");
logger.error("Something went wrong");

app.use("/test", (req, res) => {
    res.send("Server working fine bro...")
})

app.use(errorMiddleware);

export default app;