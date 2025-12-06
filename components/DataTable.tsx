
"use client";

import { DataPoint } from "@/lib/datasets";
import { useState } from "react";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { clsx } from "clsx";

interface DataTableProps {
    data: DataPoint[];
    xLabel: string;
    yLabel: string;
}

export function DataTable({ data, xLabel, yLabel }: DataTableProps) {
    const [isOpen, setIsOpen] = useState(false);

    const downloadCSV = () => {
        const header = `${xLabel},${yLabel}\n`;
        const rows = data.map(pt => `${pt.x},${pt.y}`).join("\n");
        const blob = new Blob([header + rows], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "dataset.csv";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="border border-white/10 rounded-2xl overflow-hidden bg-card/30">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 transition-colors"
            >
                <span className="font-semibold text-purple-200">View Dataset Table</span>
                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            {isOpen && (
                <div className="p-4 border-t border-white/10">
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={downloadCSV}
                            className="flex items-center gap-2 text-xs font-medium text-pink-400 hover:text-pink-300 transition-colors border border-pink-500/20 px-3 py-1.5 rounded-lg hover:bg-pink-500/10"
                        >
                            <Download size={14} /> Export CSV
                        </button>
                    </div>
                    <div className="max-h-64 overflow-y-auto rounded-lg border border-white/5">
                        <table className="w-full text-sm text-center">
                            <thead className="bg-[#2E1655] text-purple-200 sticky top-0">
                                <tr>
                                    <th className="py-3 px-4">Index</th>
                                    <th className="py-3 px-4 text-purple-100">{xLabel} (x)</th>
                                    <th className="py-3 px-4 text-pink-100">{yLabel} (y)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {data.map((pt, i) => (
                                    <tr key={i} className={clsx("hover:bg-white/5 transition-colors", i % 2 === 1 && "bg-black/20")}>
                                        <td className="py-2 px-4 text-muted-foreground font-mono">{i + 1}</td>
                                        <td className="py-2 px-4 font-mono text-white">{pt.x}</td>
                                        <td className="py-2 px-4 font-mono text-white">{pt.y}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
