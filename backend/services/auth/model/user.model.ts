import mongoose from "mongoose";

export default interface UserModel {
    firebaseUID: string;
    name: string;
    email: string;
    avatar?: string;
}

const userSchema = new mongoose.Schema<UserModel>(
    {
        firebaseUID: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },

        avatar: {
            type: String,
            default: "",
            trim: true,
        },
    },
    {
        timestamps: true,
    },
);

export const User = mongoose.model("User", userSchema);
