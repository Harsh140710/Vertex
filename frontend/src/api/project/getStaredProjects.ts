import { api } from "../../utils/axios";

export const getStaredProjects = async () => {
    try {
        const data = await api.get("/project/stared");

        return data;
    } catch (error: any) {
        console.error("Create Project Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
