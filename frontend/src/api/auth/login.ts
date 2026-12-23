import { api } from "../../utils/axios";

export const login = async (token: string) => {
    try {
        const data = await api.post("/auth/login", {
            token,
        });

        return data;
    } catch (error: any) {
        console.error("Login Error:", error?.response?.data?.message ?? error);
        return null;
    }
};
