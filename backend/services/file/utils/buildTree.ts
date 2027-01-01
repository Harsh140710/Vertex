import type { HydratedDocument, Types } from "mongoose";
import type FileModel from "../models/files.model";

export type TreeNode = FileModel & {
    _id: Types.ObjectId;
    children: TreeNode[];
};

export const buildTree = (files: HydratedDocument<FileModel>[]) => {
    const map: Record<string, TreeNode> = {};
    const tree: TreeNode[] = [];

    // store every file/folder by its id, with an empty children array
    files.forEach((file) => {
        map[file._id.toString()] = { ...file.toObject(), children: [] };
    });

    // put each one inside its parent, or at the top level if it has no parent
    files.forEach((file) => {
        const node = map[file._id.toString()]!;

        if (file.parentId) {
            map[file.parentId.toString()]?.children.push(node);
        } else {
            tree.push(node);
        }
    });

    return tree;
};
