import type { Request, Response } from "express";
import { app } from "../config/firebase";
import { getAuth } from "firebase-admin/auth";
import { User } from "../model/user.model";
import crypto from "crypto";
import redis from "../../../shared/redis/redis";

export const login = async (req: Request, res: Response) => {
    try {
        const { token } = req.body;

        const decoded = await getAuth(app).verifyIdToken(token);

        let user = await User.findOne({
            firebaseUID: decoded.uid,
        });

        if (!user) {
            user = await User.create({
                firebaseUID: decoded.uid,
                name: decoded.name,
                email: decoded.email,
                avatar: decoded.picture,
            });
        }

        const sessionID = crypto.randomUUID();

        await redis.set(
            `session-${sessionID}`,
            JSON.stringify({
                name: user.name,
                _Id: user._id,
                email: user.email,
                avatar: user.avatar,
            }),
            "EX",
            7 * 24 * 60 * 60,
        );

        res.cookie("session", sessionID, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({ "message": "Login Successfully !!!", user });
    } catch (error: any) {
        console.log("Login Error:", error);
        res.status(500).json({
            message: `Login Error ${error}`,
        });
    }
};


export const logout = async (req: Request, res: Response) => {
    try {
        const sessionID = req.cookies?.session;
        await redis.del(`session-${sessionID}`);

        res.clearCookie("session");
        res.status(200).json({ "message": "Logout Successfully !!" })
    } catch (error: any) {
        console.log("Logout Error:", error);
        res.status(500).json({
            message: `Logout Error ${error}`,
        });
    }
}