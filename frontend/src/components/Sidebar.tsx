import { motion } from "motion/react";
import { FaRegFolder, FaRegStar } from "react-icons/fa";
import { FiZap } from "react-icons/fi";

type SidebarProps = {
    activeSession: "projects" | "stared";
    setActiveSession: (session: string) => void;
};

const Sidebar = ({ activeSession, setActiveSession }: SidebarProps) => {

    return (
        <aside className="flex h-full w-1/5 shrink-0 flex-col border-r border-slate-200/70 bg-white/60 px-3 py-5 font-sans backdrop-blur-xl transition-colors duration-300 dark:border-white/[0.06] dark:bg-white/[0.02]">
            <div className="flex flex-col gap-1">
                <motion.div
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[11.5px] font-medium transition-colors duration-150 cursor-pointer ${activeSession === "projects" ? "text-slate-900 dark:text-white" : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200"}`}
                    onClick={() => setActiveSession("projects")}
                >
                    {activeSession === "projects" && (
                        <div className="absolute inset-0 rounded-lg border border-slate-900/10 bg-slate-900/0 dark:border-white/10 dark:bg-white/10" />
                    )}

                    <FaRegFolder size={17} strokeWidth={2} className="relative" />
                    <span className="relative">Projects</span>
                </motion.div>

                <motion.div
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[11.5px] font-medium transition-colors duration-150 cursor-pointer ${activeSession === "stared" ? "text-slate-900 dark:text-white" : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200"}`}
                    onClick={() => setActiveSession("stared")}
                >
                    {activeSession === "stared" && (
                        <div className="absolute inset-0 rounded-lg border border-slate-900/10 bg-slate-900/0 dark:border-white/10 dark:bg-white/10" />
                    )}

                    <FaRegStar size={17} strokeWidth={2} className="relative" />
                    <span className="relative">Stared</span>
                </motion.div>
            </div>

            <div className="my-4 h-px bg-slate-200/70 dark:bg-white/[0.06]" />

            <div className="rounded-xl border border-slate-200/70 bg-white/70 p-3.5 shadow-sm backdrop-blur-xl dark:border-white/[0.07] dark:bg-white/[0.03] dark:shadow-none">
                <h2 className="mb-1 text-[12.5px] font-medium text-slate-700 dark:text-slate-300">Upgrade Plan</h2>
                <p className="mb-3 text-[11.5px] leading-snug text-slate-400 dark:text-slate-500">Upgrade to Pro for more credits</p>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-opacity duration-150 hover:opacity-90 dark:bg-white dark:text-slate-900 cursor-pointer">
                    <FiZap size={16} fill="currentColor"/>
                    Upgrade Now
                </motion.button>
            </div>
        </aside>
    )
}

export default Sidebar