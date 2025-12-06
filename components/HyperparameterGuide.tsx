
import { clsx } from "clsx";

export function HyperparameterGuide() {
    return (
        <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 text-sm">
            <div className="bg-[#7c3aed] text-white p-3 font-semibold grid grid-cols-12 gap-4">
                <div className="col-span-3">Learning Rate (α)</div>
                <div className="col-span-3">Iterations</div>
                <div className="col-span-6">Effect</div>
            </div>
            <div className="divide-y divide-white/10">
                <div className="grid grid-cols-12 gap-4 p-3 hover:bg-white/5 transition-colors">
                    <div className="col-span-3 font-mono text-pink-300">0.001 - 0.005</div>
                    <div className="col-span-3 font-mono text-purple-200">300 - 500</div>
                    <div className="col-span-6 text-muted-foreground">Slow, stable convergence (good for complex datasets)</div>
                </div>
                <div className="grid grid-cols-12 gap-4 p-3 hover:bg-white/5 transition-colors bg-white/[0.02]">
                    <div className="col-span-3 font-mono text-pink-300">0.01 - 0.05</div>
                    <div className="col-span-3 font-mono text-purple-200">100 - 300</div>
                    <div className="col-span-6 text-muted-foreground">Balanced convergence (recommended starting point)</div>
                </div>
                <div className="grid grid-cols-12 gap-4 p-3 hover:bg-white/5 transition-colors">
                    <div className="col-span-3 font-mono text-pink-300">0.05 - 0.1</div>
                    <div className="col-span-3 font-mono text-purple-200">50 - 100</div>
                    <div className="col-span-6 text-muted-foreground">Fast convergence, potential instability (for simple datasets)</div>
                </div>
            </div>
            <div className="p-3 bg-pink-500/10 border-t border-pink-500/20 text-xs text-pink-200">
                <strong>Tip:</strong> If the cost function plot oscillates or increases, try reducing the learning rate.
            </div>
        </div>
    );
}
