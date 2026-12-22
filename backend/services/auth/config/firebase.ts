import { cert, initializeApp } from "firebase-admin";

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Firebase Admin credentials are missing from the auth service environment.");
}

export const app = initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
});
