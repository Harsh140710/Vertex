import { api } from "../../utils/axios";

export const getProjectById = async (id: string) => {
    try {
        const data = await api.get(`/api/project/${id}`);

        return data;
    } catch (error: any) {
        console.error("Get All Project Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
