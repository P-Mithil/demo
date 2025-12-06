import { clsx } from "clsx";

interface Point {
    x: number;
    y: number;
}

interface GraphPlaceholderProps {
    title?: string;
    showRegressionLine?: boolean;
    dataPoints?: Point[];
    slope?: number;
    intercept?: number;
}

export function GraphPlaceholder({
    title,
    showRegressionLine = false,
    dataPoints = [],
    slope = 0,
    intercept = 0
}: GraphPlaceholderProps) {

    // Scale helper: Input X (0-10) -> SVG X (0-100%)
    // Input Y (0-100) -> SVG Y (100%-0%) (SVG y is top-down)
    const scaleX = (x: number) => (x / 10) * 100;
    const scaleY = (y: number) => 100 - y; // Assumes Y max is 100

    // Calculate line coordinates
    // y = mx + c
    // Start point (x=0)
    const startX = 0;
    const startY = slope * 0 + intercept;

    // End point (x=10)
    const endX = 10;
    const endY = slope * 10 + intercept;

    const x1 = scaleX(startX);
    const y1 = scaleY(startY);
    const x2 = scaleX(endX);
    const y2 = scaleY(endY);

    return (
        <div className="relative w-full aspect-video bg-[#150a25] border border-purple-500/20 rounded-xl overflow-hidden shadow-inner flex flex-col">
            {/* Title Badge */}
            {title && (
                <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-r from-pink-500/80 to-purple-600/80 flex items-center justify-center text-white font-semibold text-xs md:text-sm tracking-wide z-10">
                    {title}
                </div>
            )}

            {/* Cartesian Grid */}
            <div className="absolute inset-x-8 md:inset-x-12 inset-y-8 md:inset-y-12">
                {/* Y-Axis Grid Lines (horizontal) */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                    {[100, 80, 60, 40, 20, 0].map((val) => (
                        <div key={val} className="w-full border-t border-purple-400/30 flex items-center">
                            <span className="absolute -left-6 md:-left-8 text-[10px] text-purple-300 w-4 text-right">{val}</span>
                        </div>
                    ))}
                </div>
                {/* X-Axis Grid Lines (vertical) */}
                <div className="absolute inset-0 flex justify-between pointer-events-none opacity-20">
                    {[0, 2, 4, 6, 8, 10].map((val) => (
                        <div key={val} className="h-full border-l border-purple-400/30 flex flex-col justify-end">
                            <span className="absolute -bottom-6 w-0 flex justify-center text-[10px] text-purple-300">
                                <span className="w-4 text-center">{val}</span>
                            </span>
                        </div>
                    ))}
                </div>

                {/* SVG Drawing Area */}
                <svg className="w-full h-full overflow-visible z-20">
                    {/* Data Points */}
                    {dataPoints.map((p, i) => (
                        <circle
                            key={i}
                            cx={`${scaleX(p.x)}%`}
                            cy={`${scaleY(p.y)}%`}
                            r="6"
                            className="fill-blue-400 hover:fill-blue-300 transition-colors"
                        />
                    ))}

                    {/* Regression Line */}
                    {showRegressionLine && (
                        <line
                            x1={`${x1}%`}
                            y1={`${y1}%`}
                            x2={`${x2}%`}
                            y2={`${y2}%`}
                            className="stroke-pink-500 stroke-[4]"
                            strokeLinecap="round"
                        />
                    )}
                </svg>
            </div>

            {/* Axes Labels */}
            <div className="absolute left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] text-purple-300 font-mono tracking-widest hidden md:block">
                EXAM SCORE
            </div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-purple-300 font-mono tracking-widest hidden md:block">
                STUDY HOURS
            </div>

            {/* Legend */}
            <div className="absolute top-12 right-4 md:right-8 flex flex-col md:flex-row gap-2 md:gap-4 text-[10px] md:text-xs font-medium z-30">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="text-blue-200">Scores</span>
                </div>
                {showRegressionLine && (
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-1 bg-pink-500 rounded-full" />
                        <span className="text-pink-200">Regression Line</span>
                    </div>
                )}
            </div>
        </div>
    );
}
