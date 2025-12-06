import { clsx } from "clsx";

interface SectionCardProps {
    children: React.ReactNode;
    className?: string;
    sectionNumber?: string; // e.g. "1" or "2"
    title?: string;
}

export function SectionCard({ children, className, sectionNumber, title }: SectionCardProps) {
    return (
        <div className={clsx(
            "relative w-full max-w-4xl mx-auto mb-8 p-6 md:p-10",
            "bg-card/50 backdrop-blur-sm border border-white/5 shadow-2xl rounded-3xl",
            "transition-all duration-300 hover:shadow-purple-500/10 hover:border-white/10",
            className
        )}>
            {/* Decorative gradient glow effect behind the card */}
            <div className="absolute -inset-0.5 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl opacity-20 -z-10" />

            {(sectionNumber || title) && (
                <div className="flex items-center gap-4 mb-8">
                    {sectionNumber && (
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 text-white font-bold text-lg shadow-lg shadow-orange-500/30">
                            {sectionNumber}
                        </div>
                    )}
                    {title && (
                        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-100 dark:from-white dark:to-purple-200">
                            {title}
                        </h2>
                    )}
                    {/* Header underline/divider */}
                </div>
            )}
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                {children}
            </div>
        </div>
    );
}
