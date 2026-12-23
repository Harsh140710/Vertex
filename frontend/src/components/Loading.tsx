type LoadingProps = {
    size?: number;
    label?: string;
    className?: string;
};

const Loading = ({ size = 20, label, className = "" }: LoadingProps) => {
    return (
        <span
            role="status"
            aria-live="polite"
            className={`inline-flex items-center gap-2.5 text-slate-700 dark:text-slate-700 ${className}`}
        >
            <svg
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                className="animate-spin"
                aria-hidden="true"
            >
                {/* faint track */}
                <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="opacity-20"
                />
                {/* moving arc */}
                <path
                    d="M21 12a9 9 0 0 0-9-9"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </svg>
            {label ? (
                <span className="text-[13.5px] font-semibold">{label}</span>
            ) : (
                <span className="sr-only">Loading</span>
            )}
        </span>
    );
};

export default Loading;
