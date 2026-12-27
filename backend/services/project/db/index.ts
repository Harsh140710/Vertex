import mongoose from "mongoose";

export const ConnectDB = async () => {
    const MONGODB_URI = process.env.MONGODB_URI;

    if (!MONGODB_URI) {
        console.error("MongoDB connection error: MONGODB_URI is not set");
        return;
    }

    try {
        await mongoose.connect(MONGODB_URI);
        console.log("✅ MongoDB is connected !");
    } catch (error: any) {
        console.error(
            `❌ MongoDB connection ERROR !! ${error.message.message[0]}`,
        );
    }
};
