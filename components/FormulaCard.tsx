import { clsx } from "clsx";

interface FormulaCardProps {
    children: React.ReactNode;
    className?: string;
}

export function FormulaCard({ children, className }: FormulaCardProps) {
    return (
        <div className={clsx(
            "relative group my-8 p-8 overflow-hidden",
            "bg-[#0F0518]/80 dark:bg-[#0A0110]/80 border border-white/10 rounded-2xl",
            "flex justify-center items-center text-center",
            "font-serif text-2xl md:text-3xl text-purple-100 tracking-wide",
            "shadow-inner shadow-black/50",
            className
        )}>
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-pink-500 to-purple-600" />

            {/* Slight glow on hover */}
            <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
