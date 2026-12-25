import { api } from "../../utils/axios";

export const createProject = async (name: string, description: string) => {
    try {
        const data = await api.post("/api/project", {
            name,
            description
        });

        return data;
    } catch (error: any) {
        console.error("Create Project Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
