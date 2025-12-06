
"use client";

import { DatasetDef } from "@/lib/datasets";
import { clsx } from "clsx";

interface DatasetSelectProps {
    datasets: DatasetDef[];
    selectedId: string;
    onSelect: (id: string) => void;
    disabled?: boolean;
}

export function DatasetSelect({ datasets, selectedId, onSelect, disabled }: DatasetSelectProps) {
    const selected = datasets.find(d => d.id === selectedId) || datasets[0];

    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <label htmlFor="dataset-select" className="text-sm font-medium text-purple-200 uppercase tracking-wider">
                    Select Dataset
                </label>
                <select
                    id="dataset-select"
                    value={selectedId}
                    onChange={(e) => onSelect(e.target.value)}
                    disabled={disabled}
                    className={clsx(
                        "w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:ring-2 focus:ring-pink-500 transition-all",
                        disabled && "opacity-50 cursor-not-allowed"
                    )}
                >
                    {datasets.map(d => (
                        <option key={d.id} value={d.id} className="bg-[#1E0F2F]">
                            {d.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
                <h4 className="font-semibold text-pink-400">{selected.name}</h4>
                <p className="text-sm text-muted-foreground">{selected.description}</p>
                <div className="flex gap-4 text-xs font-mono text-gray-400 mt-2">
                    <span>X: {selected.xLabel}</span>
                    <span>Y: {selected.yLabel}</span>
                    <span>N: {selected.data.length} samples</span>
                </div>
            </div>
        </div>
    );
}
