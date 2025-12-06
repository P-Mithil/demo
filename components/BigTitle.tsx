
import { clsx } from "clsx";

interface BigTitleProps {
    title: string;
    highlight?: string;
    subtitle?: string;
    className?: string;
}

export function BigTitle({ title, highlight, subtitle, className }: BigTitleProps) {
    return (
        <div className={clsx("space-y-2", className)}>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">{title}</span> {highlight && <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">{highlight}</span>}
            </h1>
            {subtitle && <p className="text-xl text-muted-foreground">{subtitle}</p>}
        </div>
    );
}
