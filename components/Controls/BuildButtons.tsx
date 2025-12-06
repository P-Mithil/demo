
"use client";

import { clsx } from "clsx";
import { Play, Pause, RotateCcw, Zap } from "lucide-react";

interface BuildButtonsProps {
    onBuild: () => void;
    onReset: () => void;
    onPlayPause: () => void;
    isBuilding: boolean;
    isPlaying: boolean;
    hasModel: boolean;
}

export function BuildButtons({ onBuild, onReset, onPlayPause, isBuilding, isPlaying, hasModel }: BuildButtonsProps) {
    return (
        <div className="grid grid-cols-2 gap-3">
            {!hasModel ? (
                <button
                    onClick={onBuild}
                    disabled={isBuilding}
                    className={clsx(
                        "col-span-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold transition-all shadow-lg",
                        isBuilding
                            ? "bg-gray-600 text-gray-300 cursor-wait"
                            : "bg-gradient-to-r from-pink-500 to-red-500 text-white hover:shadow-pink-500/30 hover:scale-[1.02]"
                    )}
                >
                    <Zap size={20} className={isBuilding ? "animate-pulse" : "fill-current"} />
                    {isBuilding ? "Training..." : "Build Model"}
                </button>
            ) : (
                <>
                    <button
                        onClick={onPlayPause}
                        className={clsx(
                            "flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold transition-all shadow-lg",
                            isPlaying
                                ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 hover:bg-yellow-500/30"
                                : "bg-green-500 text-white hover:bg-green-600 shadow-green-500/20"
                        )}
                    >
                        {isPlaying ? (
                            <>
                                <Pause size={20} className="fill-current" /> Pause
                            </>
                        ) : (
                            <>
                                <Play size={20} className="fill-current" /> Play Animation
                            </>
                        )}
                    </button>

                    <button
                        onClick={onReset}
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all hover:border-white/20"
                    >
                        <RotateCcw size={18} />
                        Reset
                    </button>
                </>
            )}
        </div>
    );
}
