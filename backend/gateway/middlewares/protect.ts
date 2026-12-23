import type { NextFunction, Request, Response } from "express";
import redis from "../../shared/redis/redis";

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // The login controller sets the cookie as "session"
        const sessionID = req.cookies?.session;

        if (!sessionID) {
            return res.status(401).json({ message: "Unauthorized ! Please Login." });
        }

        const result = await redis.get(`session-${sessionID}`);

        // Session expired or never existed
        if (!result) {
            res.clearCookie("session");
            return res.status(401).json({ message: "Session expired ! Please Login again." });
        }

        const user = JSON.parse(result);

        // Make the user available to the gateway and to the proxied services
        res.locals.user = user;
        req.headers["user"] = JSON.stringify(user);

        next();
    } catch (error: any) {
        console.log("Protect Error:", error);
        res.status(500).json({ message: "Something went wrong while checking your session." });
    }
};
