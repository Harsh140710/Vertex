import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { useEffect } from "react";
import { me } from "./api/auth/me";
import { useDispatch } from "react-redux";
import { setUserData } from "./store/userSlice";
import ProjectPage from "./pages/ProjectPage";

const App = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        const fetch = async () => {
            const data = await me();
            dispatch(setUserData(data?.data?.user ?? null))
        }

        fetch();
    }, [])

    return (
        <Routes>
            <Route path="/" element={<Dashboard />}></Route>
            <Route path="/project/:id" element={<ProjectPage />}></Route>
        </Routes>
    );
};

export default App;
