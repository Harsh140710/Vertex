import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import proxy from "express-http-proxy";

dotenv.config();

const PORT = process.env.PORT! || 8001;

const app = express();

app.use(express.json());
app.use(
    cors({
        // FRONTEND_URL can hold several origins separated by commas
        origin: (process.env.FRONTEND_URL
            ? process.env.FRONTEND_URL.split(",").map((url) => url.trim())
            : ["http://localhost:5173", "http://localhost:5174"]),
        credentials: true,
    }),
);
app.use(cookieParser());
app.use(morgan("dev"));


import { protect } from "./middlewares/protect";
import { getCurrentUser } from "./controllers/user.controller";
import { proxyWithHeader } from "./utils/proxyWthHeader";

// Auth Route
app.use("/api/auth", proxy(process.env.AUTH_SERVICE!));
app.get("/api/me", protect, getCurrentUser);

// Project Route
app.use("/api/project", protect, proxyWithHeader(process.env.PROJECT_SERVICE!));
app.use("/api/file", protect, proxyWithHeader(process.env.FILE_SERVICE!));


// Health Check Route
app.get("/", (_: Request, res: Response) => {
    res.json({ message: "Gateway Health Check is OK !!!" });
});

// Server
app.listen(PORT, () => {
    console.log(`Gateway is Started at ${PORT}`);
});
