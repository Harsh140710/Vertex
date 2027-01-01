import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { ConnectDB } from "./db";

dotenv.config();

const PORT = process.env.PORT! || 8003;

const app = express();

app.use(express.json());

app.get("/", (_: Request, res: Response) => {
    res.json({ message: "Files Health Check is OK !!!" });
});

import fileRouter from "./routes/file.route";

app.use("/", fileRouter);

app.listen(PORT, () => {
    ConnectDB();
    console.log(`Files is Started at ${PORT}`);
});
