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
        origin: process.env.FRONTEND_URL! || "http://localhost:5173",
        credentials: true,
    }),
);
app.use(cookieParser());
app.use(morgan("dev"));

app.use("/api/auth", proxy(process.env.AUTH_SERVICE!));

app.get("/", (_: Request, res: Response) => {
    res.json({ message: "Gateway Health Check is OK !!!" });
});

app.listen(PORT, () => {
    console.log(`Gateway is Started at ${PORT}`);
});
