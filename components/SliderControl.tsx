"use client";

import { clsx } from "clsx";

interface SliderControlProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange?: (val: number) => void;
    className?: string;
}

export function SliderControl({ label, value, min, max, step = 1, onChange, className }: SliderControlProps) {
    return (
        <div className={clsx("flex flex-col gap-2 w-full", className)}>
            <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-purple-200 uppercase tracking-widest">{label}</label>
                <span className="text-sm font-mono text-pink-400 bg-pink-500/10 px-2 py-1 rounded">{value}</span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                className="w-full h-2 bg-purple-900 rounded-lg appearance-none cursor-pointer accent-pink-500 hover:accent-pink-400 transition-all"
                onChange={(e) => onChange && onChange(Number(e.target.value))}
                suppressHydrationWarning={true}
            />
        </div>
    );
}
