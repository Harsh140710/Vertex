import { motion } from "motion/react";
import { BiSolidStar, BiStar, BiTrash } from "react-icons/bi";
import { useDispatch } from "react-redux";
import {
    removeProject,
    setCurrentProjects,
    starredProject,
} from "../store/projectSlice";
import { toggleStar } from "../api/project/toggleStar";
import { useState } from "react";
import { deleteProject } from "../api/project/deleteProject";
import { useNavigate } from "react-router-dom";

const ProjectsCard = ({ project }: { project: Project }) => {
    const [loadingStar, setLoadingStar] = useState<boolean>(false);
    const [confirmDelete, setConfirmDelete] = useState<boolean>(false);

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const handleToggleStar = async () => {
        setLoadingStar(true);
        const res = await toggleStar(project._id);
        if (res) dispatch(starredProject(project._id));
        setLoadingStar(false);
    };
    const handleDelete = async () => {
        setLoadingStar(true);
        const res = await deleteProject(project._id);
        if (res) dispatch(removeProject(project._id));
        setLoadingStar(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="group relative cursor-pointer rounded-xl border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] dark:border-white/[0.07] dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/[0.14] dark:hover:bg-white/[0.045]"
        >
            <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                disabled={loadingStar}
                onClick={handleToggleStar}
                className={`absolute right-4 top-2 cursor-pointer rounded-md p-1 transition-opacity hover:text-amber-400 ${project.starred ? "opacity-100 text-amber-400" : "opacity-0 text-zinc-300 group-hover:opacity-100 dark:text-zinc-600"} ${loadingStar ? "cursor-wait opacity-60" : ""}`}
            >
                {project.starred ? (
                    <BiSolidStar size={18} />
                ) : (
                    <BiStar size={18} />
                )}
            </motion.button>
            <div
                onClick={() => {
                    dispatch(setCurrentProjects(project));
                    navigate(`/project/${project._id}`);
                }}
            >
                <h3 className="mb-1.5 truncate pr-6 text-[14px] font-semibold tracking-tight text-zinc-900 dark:text-white">
                    {project.name}
                </h3>
                <p className="line-clamp-2 min-h-[2.5em] text-[12.5px] leading-snug text-zinc-500">
                    {project.description || "No Description"}
                </p>
            </div>
            <div className="mt-4 flex items-center justify-end border-t border-black/[0.05] pt-3 dark:border-white/[0.06]">
                {confirmDelete ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                    >
                        <button
                            onClick={() => setConfirmDelete(false)}
                            className="rounded-md px-2 py-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            disabled={loadingStar}
                            onClick={handleDelete}
                            className="rounded-md bg-red-500/10 px-2 py-1 text-[11px] font-medium text-red-500 hover:bg-red-500/20 dark:text-red-400 disabled:cursor-wait disabled:opacity-50 cursor-pointer"
                        >
                            Confirm
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={(e) => {
                            setConfirmDelete(true);
                        }}
                        className="flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] text-zinc-300 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100 dark:text-zinc-600 dark:hover:text-red-400 cursor-pointer"
                    >
                        <BiTrash size={17} />
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default ProjectsCard;
