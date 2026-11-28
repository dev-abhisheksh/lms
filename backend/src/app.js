import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import errorMiddleware from "./middleware/error.middleware.js";
import logger from "./config/logger.js";
import httpLogger from "./middleware/httpLogger.middleware.js";
dotenv.config();

const app = express();



app.use("/test", (req, res) => {
    res.send("Server working fine bro...")
})

app.use(httpLogger)
app.use(errorMiddleware);

export default app;