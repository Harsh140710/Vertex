import type { Request, Response } from "express";

// Runs after `protect`, which stores the session user in res.locals.user
export const getCurrentUser = async (_req: Request, res: Response) => {
    try {
        const user = res.locals.user;

        if (!user) {
            return res.status(401).json({ message: "Unauthorized ! Please Login." });
        }

        return res.status(200).json({ user });
    } catch (error: any) {
        console.log("Get Current User Error:", error);
        return res.status(500).json({ message: `Get Current User Error ${error}` });
    }
};
