import { api } from "../../utils/axios";

export const logout = async () => {
    try {
        const data = await api.get("/auth/logout");

        return data;
    } catch (error: any) {
        console.error("Login Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
