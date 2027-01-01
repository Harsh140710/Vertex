import { FcGoogle } from "react-icons/fc";
import { auth, googleProider } from "../config/firebase";
import { signInWithPopup } from "firebase/auth";
import { login } from "../api/auth/login";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../store/userSlice";
import type { RootState } from "../store/store";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { FaFeatherAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { motion } from "motion/react";
import { getProjects } from "../api/project/getprojects";
import { setProjects } from "../store/projectSlice";
import { getStaredProjects } from "../api/project/getStaredProjects";
import { AiFillFolderOpen } from "react-icons/ai";
import ProjectsCard from "../components/ProjectsCard";
import CreateProjectModel from "../components/CreateProjectModel";

type Session = "projects" | "stared";

const Dashboard = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [activeSession, setActiveSession] = useState<Session>("projects");
    const [isProjectsLoading, setIsProjectsLoading] = useState<boolean>(false);
    const [openModel, setOpenModel] = useState<boolean>(false);

    const dispatch = useDispatch();
    const { userData } = useSelector(
        (state: RootState) =>
            state.user as { userData: { name?: string } | null },
    );
    const { projects } = useSelector((state: RootState) => state.project);

    const handleLogin = async () => {
        setIsLoading(true);
        const result = await signInWithPopup(auth, googleProider);
        const token = await result.user.getIdToken();
        const data = await login(token);

        // Store user's Data
        if (data) {
            dispatch(setUserData(data.data.user));
        }

        // Stop Loading
        setIsLoading(false);
    };

    const fetchAllProjects = async () => {
        setIsProjectsLoading(true);
        const data = await getProjects();
        dispatch(setProjects(data?.data));
        setIsProjectsLoading(false);
    };
    const fetchStaredProjects = async () => {
        setIsProjectsLoading(true);
        const data = await getStaredProjects();
        dispatch(setProjects(data?.data));
        setIsProjectsLoading(false);
    };

    useEffect(() => {
        if (activeSession === "projects") {
            fetchAllProjects();
        } else {
            fetchStaredProjects();
        }
    }, [activeSession]);

    // if we don't have data that time login show
    if (!userData) {
        return (
            <div className="relatice flex h-screen w-full items-center justify-center overflow-hidden bg-slate-50 px-4 transition-colors duration-300 dark:bg-[#07070c]">
                <div className="pointer-events-none absolute -top-32 left-1/2 hidden h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-white/[0.05] blur-[120px] dark:blaock" />

                <div className="relative w-full max-w-sm rounded-2xl border border-slate-200/70 bg-white/80 p-8 text-center shadow-xl shadow-slate-200/50 backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.03] dark:shadow-black/40">
                    {/* AI Box */}
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-lg shadow-black/5 dark:border-transparent">
                        <span className="text-lg font-bold text-slate-900">
                            AI
                        </span>
                    </div>

                    <h2 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                        Welcome to Vertex AI
                    </h2>

                    <p className="mb-6 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                        Sign in to access your projects and continue building.
                    </p>

                    <button
                        onClick={handleLogin}
                        disabled={isLoading}
                        className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white py-2.5 text-[13.5px] font-bold text-slate-800 shadow-sm transition-colors duration-150 hover:bg-slate-50 disabled:opacity-70 dark:border-transparent dark:bg-white dark:hover:bg-slate-100 cursor-pointer"
                    >
                        {isLoading ? (
                            <Loading label="Signing in..." />
                        ) : (
                            <>
                                <FcGoogle size={20} />
                                Continue with Google
                            </>
                        )}
                    </button>

                    <p className="mt-5 text-[11px] text-slate-400 dark:text-slate-500">
                        By continuing agree to our Terms & Privacy Policy.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden bg-slate-50 transition-colors duration-300 dark:bg-[#07070c]">
            <div className="pointer-events-none absolute -top-40 left-1/3 hidden h-[700px] w-[700px] rounded-full bg-white/[0.04] blur-[140px] dark:block" />
            <div className="pointer-events-none absolute top-1/3 right-0 hidden h-[500px] w-[500px] rounded-full bg-white/[0.04] blur-[140px] dark:block" />

            <div className="relative flex min-h-0 flex-1 flex-col">
                <Navbar />

                <div className="flex min-h-0 flex-1">
                    <Sidebar
                        activeSession={activeSession}
                        setActiveSession={(session) => {
                            if (
                                session === "projects" ||
                                session === "stared"
                            ) {
                                setActiveSession(session);
                            }
                        }}
                    />

                    <div className="min-h-0 flex-1 overflow-y-auto px-8 py-8 [scrollbar-width:thin] [scrollbar-color:rgba(100,116,139,0.35)_transparent] [&::-webkit-scrollbar]:w-2 [&::webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-clip-padding hover:[&::-webkit-scrollbar-thumb]:bg-slate-400 dark:[&::-webkit-scrollbar-thumb]:bg-white/10 dark:hover:[&::-webkit-scrollbar-thumb]:bg-white/20">
                        <div className="mb-8 flex items-start justify-between">
                            <div>
                                <h1 className="flex items-center gap-2 text-[26px] font-bold text-slate-900 dark:text-white ">
                                    Welcome Back,{" "}
                                    {(
                                        userData as { name?: string } | null
                                    )?.name?.split(" ")[0] || "User"}
                                    <span className="text-red-700">
                                        <FaFeatherAlt />
                                    </span>
                                </h1>

                                <p className="mt-1 text-[13.5px] text-slate-500 dark:text-slate-400">
                                    Ready to build something amazing today ?
                                </p>
                            </div>
                            <motion.button
                                whileTap={{ scale: 0.97 }}
                                className="flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-opacity duration-150 hover:opacity-90 dark:bg-white dark:text-slate-900 cursor-pointer"
                                onClick={() => setOpenModel(true)}
                            >
                                <FaPlus size={16} />
                                New Project
                            </motion.button>
                        </div>

                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
                                {activeSession === "stared"
                                    ? "Stared Projects"
                                    : "Recent Projects"}
                            </h2>
                        </div>

                        {isProjectsLoading ? (
                            <div className="flex min-h-[300px] items-center justify-center">
                                <Loading
                                    label={
                                        activeSession === "projects"
                                            ? "Recent Projects"
                                            : "Stared Projects"
                                    }
                                    className="text-slate-900 dark:text-white font-bold"
                                />
                            </div>
                        ) : projects.length === 0 ? (
                            <div className="mb-8 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white/40 py-16 text-center dark:border-white/[0.1] dark:bg-white/[0.01]">
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900/5 dark:bg-white/10">
                                    <AiFillFolderOpen
                                        size={30}
                                        className="text-slate-500 dark:text-white"
                                    />
                                </div>

                                <h3 className="mb-1.5 text-[16px] font-bold text-slate-900 dark:text-white">
                                    {activeSession === "stared"
                                        ? "No Stared Projects"
                                        : "No Projects Yet"}
                                </h3>
                                <p className="mb-1.5 text-[12px] font-semibold text-slate-400 dark:text-slate-500">
                                    {activeSession === "stared"
                                        ? "Star a project to see it here."
                                        : "Create your first project and start building something amazing."}
                                </p>
                            </div>
                        ) : (
                            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {projects.map((p) => (
                                    <ProjectsCard key={p._id} project={p} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {openModel && (
                <CreateProjectModel
                    openModel={openModel}
                    onClose={() => setOpenModel(false)}
                />
            )}
        </div>
    );
};

export default Dashboard;
