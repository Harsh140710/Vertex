import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { ConnectDB } from "./db";

dotenv.config();

const PORT = process.env.PORT! || 8002;

const app = express();

app.use(express.json());

app.get("/", (_: Request, res: Response) => {
    res.json({ message: "Auth Health Check is OK !!!" });
});

import authRouter from "./routes/auth.route";

app.use("/", authRouter);

app.listen(PORT, () => {
    ConnectDB();
    console.log(`Auth is Started at ${PORT}`);
});
