import type { Request, Response } from "express";
import { File } from "../models/files.model";
import { buildTree } from "../utils/buildTree";

export const creaetRootFolder = async (req: Request, res: Response) => {
    try {
        const { projectId, projectName } = req.body;
        const userId = req.get("x-user-id");

        if (!projectId || !projectName) return res.status(404).json({ "message": "Project ID and Name is required." });

        const existringRootFolder = await File.findOne({ projectId, parentId: null, isDeleted: false });

        if (existringRootFolder) return res.status(400).json({ "message": "Root Folder already exist." });

        const rootFolder = await File.create({
            owner: userId,
            name: projectName,
            projectId,
            type: "folder",
            parentId: null,
        });

        return res.status(201).json(rootFolder)
    } catch (error: any) {
        console.log(`Create Root Folder error ${error}`);
        res.status(500).json({ "message": `Create Root Folder error ${error}` });
    }
}

export const createFolder = async (req: Request, res: Response) => {
    try {
        const { projectId, name, parentId } = req.body;
        const userId = req.get("x-user-id");

        if (!projectId || !name || !parentId) return res.status(404).json({ "message": "Project ID and Name and Parent ID are required." });

        const existFolder = await File.findOne({ projectId, parentId, name, isDeleted: false });

        if (existFolder) return res.status(400).json({ "message": "Folder already exist." });

        const folder = await File.create({
            owner: userId,
            name,
            projectId,
            parentId,
            type: "folder",
        });

        return res.status(201).json(folder)
    } catch (error: any) {
        console.log(`Create Folder error ${error}`);
        res.status(500).json({ "message": `Create Folder error ${error}` });
    }
}

export const creaetFile = async (req: Request, res: Response) => {
    try {
        const { projectId, name, parentId, content, language } = req.body;
        const userId = req.get("x-user-id");

        if (!projectId || !name || !parentId) return res.status(404).json({ "message": "Project ID and Name and Parent ID are required." });

        const existFile = await File.findOne({ projectId, parentId, name, isDeleted: false });

        if (existFile) return res.status(400).json({ "message": "File already exist." });

        const extention = name.includes(".") ? name.split(".").pop() : "";

        const file = await File.create({
            owner: userId,
            name,
            projectId,
            parentId: parentId || null,
            type: "file",
            language,
            content,
            extentionType: extention,
            size: content.length
        });

        return res.status(201).json(file);
    } catch (error: any) {
        console.log(`Create file error ${error}`);
        res.status(500).json({ "message": `Create File error ${error}` });
    }
}

export const updateFile = async (req: Request, res: Response) => {
    try {
        const { name, content } = req.body;
        const { id } = req.params;
        const userId = req.get("x-user-id");

        const file = await File.findOne({ _id: id, owner: userId, isDeleted: false });

        if (!file) return res.status(400).json({ "message": "File already exist." });

        if (name) {
            file.name = name
            const extention = name.includes(".") ? name.split(".").pop() : "";
        }

        if (content !== undefined) {
            file.content = content;
            file.size = content.length;
        }

        await file.save();

        return res.status(201).json(file);
    } catch (error: any) {
        console.log(`Update file error ${error}`);
        res.status(500).json({ "message": `Update File error ${error}` });
    }
}

export const delteFile = async (req: Request, res: Response) => {
    try {
        const userId = req.get("x-user-id");
        const { id } = req.params;

        const file = await File.findByIdAndUpdate(id, {
            isDeleted: true
        })

        return res.status(201).json(file);
    } catch (error: any) {
        console.log(`Delete file error ${error}`);
        res.status(500).json({ "message": `Delete File error ${error}` });
    }
}

export const getFile = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = req.get("x-user-id");

        const file = await File.findOne({ _id: id, owner: userId, isDeleted: false });

        if (!file) return res.status(404).json({ "message": "File not exist." });

        return res.status(201).json(file);
    } catch (error: any) {
        console.log(`Get file error ${error}`);
        res.status(500).json({ "message": `Get File error ${error}` });
    }
}

export const getTree = async (req: Request, res: Response) => {
    try {
        const { projectId } = req.params;
        const userId = req.get("x-user-id");

        const files = await File.find({
            projectId,
            owner: userId,
            isDeleted: false
        }).sort({
            name: 1,
            type: -1
        });

        const tree = await buildTree(files);

        if (!tree) return res.status(404).json({ "message": "Tree not exist." });

        return res.status(201).json(tree);
    } catch (error: any) {
        console.log(`Get Tree error ${error}`);
        res.status(500).json({ "message": `Get Tree error ${error}` });
    }
}