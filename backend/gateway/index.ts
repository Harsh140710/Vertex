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

app.use("/api/auth", proxy(process.env.AUTH_SERVICE!));

import { protect } from "./middlewares/protect";
import { getCurrentUser } from "./controllers/user.controller";
app.get("/api/me", protect, getCurrentUser);

app.get("/", (_: Request, res: Response) => {
    res.json({ message: "Gateway Health Check is OK !!!" });
});

app.listen(PORT, () => {
    console.log(`Gateway is Started at ${PORT}`);
});
