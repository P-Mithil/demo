import { clsx } from "clsx";
import { LucideIcon, Info, Lightbulb, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

type InfoType = "default" | "definition" | "pro" | "con";

interface InfoCardProps {
    children: React.ReactNode;
    title?: string;
    type?: InfoType;
    icon?: LucideIcon;
    className?: string;
}

export function InfoCard({ children, title, type = "default", icon: Icon, className }: InfoCardProps) {

    // Determine styles based on type
    const styles = {
        default: {
            border: "border-purple-500/30",
            bg: "bg-purple-500/5",
            iconColor: "text-purple-400",
            Icon: Info
        },
        definition: {
            border: "border-blue-500/30",
            bg: "bg-blue-500/5",
            iconColor: "text-blue-400",
            Icon: Lightbulb
        },
        pro: {
            border: "border-l-4 border-l-green-500 border-y border-r border-white/5",
            bg: "bg-green-500/5",
            iconColor: "text-green-400",
            Icon: CheckCircle2
        },
        con: {
            border: "border-l-4 border-l-orange-500 border-y border-r border-white/5",
            bg: "bg-orange-500/5",
            iconColor: "text-orange-400",
            Icon: XCircle
        }
    };

    const currentStyle = styles[type];
    const DisplayIcon = Icon || currentStyle.Icon;

    return (
        <div className={clsx(
            "relative p-6 rounded-xl flex items-start gap-4",
            currentStyle.bg,
            type === 'pro' || type === 'con' ? currentStyle.border : `border ${currentStyle.border}`,
            className
        )}>
            <div className={clsx("mt-1 shrink-0", currentStyle.iconColor)}>
                <DisplayIcon size={24} />
            </div>
            <div>
                {title && <h4 className={clsx("font-bold mb-2 text-base", "text-foreground")}>{title}</h4>}
                <div className="text-muted-foreground text-sm md:text-base">
                    {children}
                </div>
            </div>
        </div>
    );
}
