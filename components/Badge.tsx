
import { clsx } from "clsx";

export function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <span className={clsx("px-2 py-1 rounded text-xs font-mono bg-white/10 text-muted-foreground border border-white/10", className)}>
            {children}
        </span>
    );
}
