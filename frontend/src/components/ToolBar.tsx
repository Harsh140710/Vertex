import type { Dispatch, SetStateAction } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { BiSolidFolderOpen } from "react-icons/bi";
import { motion } from "motion/react";
import { FaCode, FaRegEye } from "react-icons/fa";

interface Preview {
    showPreview: boolean;
    setShowPreview: Dispatch<SetStateAction<boolean>>;
}

const ToolBar = ({ showPreview, setShowPreview }: Preview) => {
    const { currentProject } = useSelector((state: RootState) => state.project);
    return (
        <div className=" relative w-full h-16 dark:bg-white/[0.03] backdrop-blur-xl border-b flex items-center justify-between px-6 gap-6 font-sans transition-colors duration-300">
            <div className="flex items-center gap-3">
                <span className="text-slate-900 dark:text-white font-bold text-[17px] tracking-tight">
                    Vertex <span className="text-red-600">AI</span>
                </span>

                <div className="h-4 w-px bg-white/10" />

                <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[13px]">
                        <BiSolidFolderOpen
                            size={22}
                            className="text-amber-500"
                        />
                    </div>

                    <div className="max-w-[220px] truncate text-sm font-medium text-zinc-300">
                        {currentProject?.name || "Project"}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-1">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowPreview?.((v) => !v)}
                    title={showPreview ? "Show Preview" : "Show Editor"}
                    className={`relative flex items-center justify-center rounded-lg p-2 transition-colors cursor-pointer ${showPreview ? "text-red-600" : "text-zinc-400 hover:text-zinc-200"}`}
                >
                    <motion.div
                        className="absolute inset-0 rounded-full bg-white/[0.06]"
                        transition={{
                            type: "spring",
                            duration: 0.35,
                            bounce: 0.15,
                        }}
                    />

                    {showPreview ? (
                        <FaRegEye size={16} className="relative" />
                    ) : (
                        <FaCode size={16} className="relative" />
                    )}
                </motion.button>
            </div>
        </div>
    );
};

export default ToolBar;
