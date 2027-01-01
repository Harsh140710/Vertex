import { useState, type Dispatch, type SetStateAction } from "react";
import type { IconType } from "react-icons";
import { AnimatePresence, motion } from "motion/react";
import { LuFiles } from "react-icons/lu";
import { RiRobot3Line } from "react-icons/ri";
import { MdTerminal } from "react-icons/md";

interface Activity {
    icon: IconType;
    label: string;
    active: boolean;
    onClick: () => void;
}

interface ActivityBarTypes {
    showExplorer: boolean;
    showAiChat: boolean;
    showTerminal: boolean;
    setShowExplorer: Dispatch<SetStateAction<boolean>>;
    setShowAiChat: Dispatch<SetStateAction<boolean>>;
    setShowTerminal: Dispatch<SetStateAction<boolean>>;
}

function ActivityIcon({ icon: Icon, label, active, onClick }: Activity) {
    const [hovered, setHovered] = useState<boolean>(false);
    return (
        <div
            className="relative"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={onClick}
                className="relative flex h-9 w-9 items-center justify-center rounded-full"
            >
                <AnimatePresence>
                    {active && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute inset-0
                         rounded-lg bg-white/[0.07] ring-1 cursor-pointer ring-white/10"
                        />
                    )}
                </AnimatePresence>

                <Icon
                    size={24}
                    className={`relative z-10 transition-colors cursor-pointer ${active ? "text-red-600" : "text-zinc-500 hover:text-zinc-300"}`}
                />

                <AnimatePresence>
                    {active && (
                        <motion.div
                            className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-gradient-to-b from-red-400 to-red-700 ring-1 cursor-pointer ring-white/10"
                            transition={{
                                type: "spring",
                                duration: 0.35,
                                bounce: 0.15,
                            }}
                        />
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {hovered && (
                        <motion.div
                            initial={{ opacity: 0, x: -4 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -4 }}
                            transition={{ duration: 0.12 }}
                            className="pointer-events-none absolute left-11 top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-md border border-white/[0.08] bg-[#17171a] px-2 py-1 text-[11px] font-medium text-zinc-300 shadow-lg shadow-black/40"
                        >
                            {label}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}

const ActivityBar = ({
    showExplorer,
    showAiChat,
    showTerminal,
    setShowExplorer,
    setShowAiChat,
    setShowTerminal,
}: ActivityBarTypes) => {
    return (
        <div className="flex w-14 shrink-0 flex-col items-center gap-2 border-r border-white/[0.03] bg-[#111113]/90 py-3">
            <ActivityIcon
                icon={LuFiles}
                label={"Explorer"}
                active={showExplorer}
                onClick={() => setShowExplorer((v) => !v)}
            />

            <ActivityIcon
                icon={RiRobot3Line}
                label={"AI Chat"}
                active={showAiChat}
                onClick={() => setShowAiChat((v) => !v)}
            />

            <div className="mt-auto flex flex-col items-center gap-2">
                <div className="mb-1 h-px w-6 bg-white/[0.06]" />
                <ActivityIcon
                    icon={MdTerminal}
                    label={"Terminal"}
                    active={showTerminal}
                    onClick={() => setShowTerminal((v) => !v)}
                />
            </div>
        </div>
    );
};

export default ActivityBar;
