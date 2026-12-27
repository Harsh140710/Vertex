import mongoose, { Schema } from "mongoose";

export default interface ProjectModel {
    owner: mongoose.Types.ObjectId
    name: string
    description?: string
    starred: boolean
    lastOpenedAt: Date
}

const projectSchema = new Schema<ProjectModel>({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    starred: {
        type: Boolean,
        default: false
    },

    lastOpenedAt: {
        type: Date,
        default: Date.now()
    }
}, { timestamps: true })

export const Project = mongoose.model("Project", projectSchema);
