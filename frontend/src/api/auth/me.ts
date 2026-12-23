import { api } from "../../utils/axios";

export const me = async () => {
    try {
        const data = await api.get("/me");

        return data;
    } catch (error: any) {
        console.error("Me Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
