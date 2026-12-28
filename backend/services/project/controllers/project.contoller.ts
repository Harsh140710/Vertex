import type { Request, Response } from "express";
import { Project } from "../models/project.model";
import redis from "../../../shared/redis/redis";

export const createProject = async (req: Request, res: Response) => {
    try {
        const userId = req.get("x-user-id");

        if (!userId) return res.status(401).json({ "message": "User Id is Required." })

        const { name, description } = req.body;

        const project = await Project.create({
            owner: userId,
            name,
            description
        });

        const key = `projects-${userId}`;
        await redis.del(key);

        return res.status(201).json(project);
    } catch (error: any) {
        console.log(`Project create error ${error}`)
        res.status(500).json({ "message": `Project Create error ${error}` })
    }
}

export const getProjects = async (req: Request, res: Response) => {
    try {
        const userId = req.get("x-user-id");

        if (!userId) return res.status(401).json({ "message": "User Id is Required." });

        const key = `projects-${userId}`;
        let result = await redis.get(key);

        if (result) {
            return res.status(200).json(JSON.parse(result));
        }

        // If not have in redis find and save them
        const project = await Project.find({
            owner: userId
        }).sort({ updatedAt: -1 });

        await redis.set(key, JSON.stringify(project));

        return res.status(200).json(project);

    } catch (error: any) {
        console.log(`GET Project create error ${error}`)
        res.status(500).json({ "message": `GET Project Create error ${error}` })
    }
}

export const getProjectsById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const project = await Project.findById(id);

        if (project) {
            project.lastOpenedAt = new Date();
            await project.save();
        }

        if (!project) return res.status(404).json({ "message": "Project not found." });

        return res.status(200).json(project);
    } catch (error: any) {
        console.log(`GET Project By ID create error ${error}`)
        res.status(500).json({ "message": `GET Project By ID Create error ${error}` })
    }
}

export const getStaredProjects = async (req: Request, res: Response) => {
    try {
        const userId = req.get("x-user-id");

        if (!userId) return res.status(401).json({ "message": "User Id is Required." });

        const key = `stared-projects-${userId}`;
        let result = await redis.get(key);

        if (result) {
            return res.status(200).json(JSON.parse(result));
        }

        const project = await Project.find({
            owner: userId,
            starred: true
        });

        await redis.set(key, JSON.stringify(project));

        if (!project) return res.status(404).json({ "message": "Project not found." });

        return res.status(200).json(project);
    } catch (error: any) {
        console.log(`GET starred Project create error ${error}`)
        res.status(500).json({ "message": `GET starred Project Create error ${error}` })
    }
}

export const toggleStar = async (req: Request, res: Response) => {
    try {
        const userId = req.get("x-user-id");

        if (!userId) return res.status(401).json({ "message": "User Id is Required." });

        const { id } = req.params;

        const project = await Project.findById(id);

        if (!project) return res.status(404).json({ "message": "Project not found." });
        project.starred = !project.starred;
        await project.save();

        const key = `stared-projects-${userId}`;
        await redis.del(key);
        await redis.del(`projects-${userId}`);

        return res.status(200).json(project);
    } catch (error: any) {
        console.log(`Toggle starred Project create error ${error}`)
        res.status(500).json({ "message": `Toggle starred Project Create error ${error}` })
    }
}

export const deleteProject = async (req: Request, res: Response) => {
    try {
        const userId = req.get("x-user-id");

        if (!userId) return res.status(401).json({ "message": "User Id is Required." });

        const { id } = req.params;

        const project = await Project.findByIdAndDelete(id);

        // Clear both lists first, so a stale entry is removed even when the project is already gone
        await redis.del(`projects-${userId}`);
        await redis.del(`stared-projects-${userId}`);

        if (!project) return res.status(404).json({ "message": "Project not found." });

        return res.status(200).json(project);
    } catch (error: any) {
        console.log(`Delete Project error ${error}`)
        res.status(500).json({ "message": `Delete Project error ${error}` })
    }
}


