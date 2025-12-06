
"use client";

import { clsx } from "clsx";

interface SliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (val: number) => void;
    disabled?: boolean;
    formatValue?: (val: number) => string;
}

export function Slider({ label, value, min, max, step = 1, onChange, disabled, formatValue }: SliderProps) {
    return (
        <div className={clsx("space-y-2 transition-opacity", disabled && "opacity-50 pointer-events-none")}>
            <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-purple-200 uppercase tracking-wider">{label}</label>
                <span className="text-sm font-mono text-pink-400 bg-pink-500/10 px-2 py-1 rounded">
                    {formatValue ? formatValue(value) : value}
                </span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                disabled={disabled}
                className="w-full h-2 bg-purple-900 rounded-lg appearance-none cursor-pointer accent-pink-500 hover:accent-pink-400 transition-all focus:outline-none focus:ring-2 focus:ring-pink-500/50"
            />
        </div>
    );
}
