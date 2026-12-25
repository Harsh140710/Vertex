import { api } from "../../utils/axios";

export const toggleStar = async (id: string) => {
    try {
        const data = await api.patch(`/api/project/${id}`);

        return data;
    } catch (error: any) {
        console.error("Create Project Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
