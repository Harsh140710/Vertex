import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { ConnectDB } from "./db";
import router from "./routes/project";

dotenv.config();

const PORT = process.env.PORT! || 8002;

const app = express();

app.use(express.json());

app.use("/", router);

app.get("/", (_: Request, res: Response) => {
    res.json({ message: "Project Health Check is OK !!!" });
});


app.listen(PORT, () => {
    ConnectDB();
    console.log(`Project is Started at ${PORT}`);
});
