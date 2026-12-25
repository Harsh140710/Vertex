import { api } from "../../utils/axios";

export const getProjects = async () => {
    try {
        const data = await api.get("/api/project");

        return data;
    } catch (error: any) {
        console.error("Get Project By ID Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
