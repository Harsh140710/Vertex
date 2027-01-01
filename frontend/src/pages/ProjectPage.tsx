import { useState } from "react";
import ActivityBar from "../components/ActivityBar";
import ToolBar from "../components/ToolBar";
import { AnimatePresence } from "motion/react";
import Explorer from "../components/Explorer";

const ProjectPage = () => {
    const [showExplorer, setShowExplorer] = useState<boolean>(false);
    const [showAiChat, setShowAiChat] = useState<boolean>(false);
    const [showTerminal, setShowTerminal] = useState<boolean>(false);
    const [showPreview, setShowPreview] = useState<boolean>(false);

    return (
        <div className="relative flex h-screen flex-col overflow-hidden bg-[#0a0a0c]">
            <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-red-500/10 blur-[140px]" />
            <div className="pointer-events-none absolute -top-20 right-1/4 h-80 w-80 rounded-full bg-red-500/10 blur-[140px]" />

            <ToolBar
                showPreview={showPreview}
                setShowPreview={setShowPreview}
            />

            <div className="flex flex-1 overflow-hidden">
                <ActivityBar
                    showExplorer={showExplorer}
                    showAiChat={showAiChat}
                    showTerminal={showTerminal}
                    setShowExplorer={setShowExplorer}
                    setShowAiChat={setShowAiChat}
                    setShowTerminal={setShowTerminal}
                />
            </div>

            <AnimatePresence initial={false}>
                {showExplorer && <Explorer />}
            </AnimatePresence>
        </div>
    );
};

export default ProjectPage;
