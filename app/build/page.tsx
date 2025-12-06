
"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Navbar } from "@/components/Navbar";
import { BigTitle } from "@/components/BigTitle";
import { ProgressBar } from "@/components/ProgressBar";
import { Badge } from "@/components/Badge";

import { DatasetSelect } from "@/components/Controls/DatasetSelect";
import { Slider } from "@/components/Controls/Slider";
import { DataTable } from "@/components/DataTable";
import { HyperparameterGuide } from "@/components/HyperparameterGuide";

import { ScatterWithLine } from "@/components/Charts/ScatterWithLine";
import { CostChart } from "@/components/Charts/CostChart";

import { DATASETS, DatasetDef } from "@/lib/datasets";
import { runGradientDescent, Snapshot } from "@/lib/linearRegression";
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Zap } from "lucide-react"; // Import icons directly
import { useRouter } from "next/navigation";
import { clsx } from "clsx";

export default function BuildModelPage() {
    const router = useRouter();

    // -- State: Configuration --
    const [selectedDatasetId, setSelectedDatasetId] = useState<string>(DATASETS[0].id);
    const [learningRate, setLearningRate] = useState<number>(0.05);
    const [iterations, setIterations] = useState<number>(100);

    // -- State: Model & Training --
    const [isBuilding, setIsBuilding] = useState(false);
    const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
    const [currentIterIndex, setCurrentIterIndex] = useState<number>(0);
    const [isPlaying, setIsPlaying] = useState(false);

    // -- Refs & Constants --
    const animationRef = useRef<number | null>(null);
    const lastFrameTimeRef = useRef<number>(0);
    const ANIMATION_SPEED_MS = 50;

    const currentDataset: DatasetDef = DATASETS.find(d => d.id === selectedDatasetId) || DATASETS[0];
    const hasModel = snapshots.length > 0;

    const currentSnapshot = hasModel
        ? snapshots[currentIterIndex]
        : { iter: 0, beta0: 0, beta1: 0, cost: 0 };

    // -- Handlers --
    const handleDatasetChange = (id: string) => {
        setSelectedDatasetId(id);
        handleReset();
    };

    const handleBuild = () => {
        setIsBuilding(true);
        setTimeout(() => {
            const result = runGradientDescent(currentDataset.data, { learningRate, iterations });
            setSnapshots(result);
            setCurrentIterIndex(0);
            setIsBuilding(false);

            // Auto-scroll to results
            document.getElementById("models-growth")?.scrollIntoView({ behavior: 'smooth' });
        }, 500);
    };

    const handleReset = () => {
        setSnapshots([]);
        setCurrentIterIndex(0);
        setIsPlaying(false);
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };

    // -- Animation Loop --
    const animate = useCallback((time: number) => {
        if (!lastFrameTimeRef.current) lastFrameTimeRef.current = time;
        const delta = time - lastFrameTimeRef.current;

        if (delta > ANIMATION_SPEED_MS) {
            setCurrentIterIndex(prev => {
                if (prev >= snapshots.length - 1) {
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
            lastFrameTimeRef.current = time;
        }

        if (isPlaying) {
            animationRef.current = requestAnimationFrame(animate);
        }
    }, [isPlaying, snapshots.length]);

    useEffect(() => {
        if (isPlaying && hasModel) {
            animationRef.current = requestAnimationFrame(animate);
        } else {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
            lastFrameTimeRef.current = 0;
        }
        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, [isPlaying, hasModel, animate]);

    return (
        <div className="min-h-screen bg-background text-foreground pb-20">
            <Navbar />

            <main className="container max-w-6xl py-8 md:py-10 space-y-12">

                {/* Header */}
                <section className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                    <div className="space-y-4">
                        {/* Breadcrumbs removed for cleaner look as per request */}
                        <BigTitle title="Build a" highlight="Linear Regression Model" />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-400">Module progress: 3 / 5</span>
                            {/* Previous button moved here for alignment */}
                            <button onClick={() => router.push('/')} className="text-sm px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 transition-colors flex items-center gap-2">
                                <ChevronLeft size={16} /> Previous
                            </button>
                        </div>
                        <div className="w-48">
                            <ProgressBar current={3} total={5} />
                        </div>
                    </div>
                </section>

                {/* 1. Select Dataset (Full Width) */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-bold text-pink-400">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-pink-500 text-white text-sm">1</div>
                        <h2>Select a Dataset</h2>
                    </div>

                    <div className="bg-[#1E0F2F] rounded-2xl p-6 border border-white/10 space-y-6">
                        {/* Dropdown */}
                        <div className="space-y-2">
                            <select
                                value={selectedDatasetId}
                                onChange={(e) => handleDatasetChange(e.target.value)}
                                disabled={isBuilding}
                                className="w-full bg-white text-black text-lg p-4 rounded-xl outline-none focus:ring-4 focus:ring-pink-500/50 transition-all font-medium"
                            >
                                {DATASETS.map(d => (
                                    <option key={d.id} value={d.id}>{d.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Description Box */}
                        <div className="bg-purple-900/30 border border-purple-500/30 p-6 rounded-xl">
                            <h3 className="text-purple-300 font-semibold mb-2">{currentDataset.name} Dataset</h3>
                            <p className="text-purple-100 leading-relaxed">{currentDataset.description}</p>
                        </div>

                        <p className="text-gray-400 text-sm">
                            Choose a dataset to see its scatter plot. This will help you understand the relationship between variables before building the model.
                        </p>

                        {/* Toggle Table */}
                        <DataTable
                            data={currentDataset.data}
                            xLabel={currentDataset.xLabel}
                            yLabel={currentDataset.yLabel}
                        />

                        {/* Visual Preview of Dataset Only (Before Build) */}
                        <div className="mt-8">
                            <h4 className="text-center text-gray-400 font-semibold mb-4 text-sm uppercase tracking-widest">{currentDataset.name} Preview</h4>
                            <div className="h-[300px] border border-white/5 rounded-xl bg-black/20 p-4">
                                <ScatterWithLine
                                    dataPoints={currentDataset.data}
                                    beta0={0} beta1={0} // No line yet
                                    xLabel={currentDataset.xLabel}
                                    yLabel={currentDataset.yLabel}
                                    iteration={0}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. Hyperparameters (Full Width) */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3 text-2xl font-bold text-pink-400">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-pink-500 text-white text-sm">2</div>
                        <h2>Choose the Hyperparameters</h2>
                    </div>

                    <div className="bg-[#1E0F2F] rounded-2xl p-6 border border-white/10 space-y-8">
                        <div className="space-y-4">
                            <p className="text-gray-300">Experiment with different hyperparameter combinations to see how they affect model training:</p>
                            <HyperparameterGuide />
                        </div>

                        {/* Controls Row */}
                        <div className="flex flex-col md:flex-row gap-8 items-end p-6 bg-black/20 rounded-xl border border-white/5">
                            <div className="flex-1 space-y-6 w-full">
                                <Slider
                                    label="Learning Rate (α)"
                                    value={learningRate}
                                    min={0.001} max={0.1} step={0.001}
                                    onChange={setLearningRate}
                                    disabled={hasModel}
                                    formatValue={(v) => v.toFixed(3)}
                                />
                                <Slider
                                    label="Iterations"
                                    value={iterations}
                                    min={10} max={500} step={10}
                                    onChange={setIterations}
                                    disabled={hasModel}
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={handleBuild}
                                    disabled={isBuilding || hasModel}
                                    className={clsx(
                                        "px-8 py-4 rounded-xl font-bold text-lg shadow-xl transition-all min-w-[160px] flex items-center justify-center gap-2",
                                        hasModel
                                            ? "bg-gray-600 text-gray-400 cursor-not-allowed opacity-50"
                                            : "bg-gradient-to-r from-red-500 to-pink-600 text-white hover:scale-105 hover:shadow-red-500/50"
                                    )}
                                >
                                    {isBuilding ? <Zap className="animate-pulse" /> : "Build Model"}
                                </button>
                                {hasModel && (
                                    <button onClick={handleReset} className="px-6 py-4 rounded-xl font-bold bg-white/10 hover:bg-white/20 text-white transition-all">
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Model's Growth (Revealed on Build) */}
                {hasModel && (
                    <section id="models-growth" className="space-y-6 animate-in slide-in-from-bottom-10 fade-in duration-700">
                        <div className="flex items-center gap-3 text-2xl font-bold text-pink-400">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-pink-500 text-white text-sm">3</div>
                            <h2>Model's Growth</h2>
                        </div>

                        <div className="bg-[#1E0F2F] rounded-2xl p-6 border border-white/10">

                            <div className="bg-purple-500/10 text-purple-200 p-4 rounded-lg mb-8 text-center border border-purple-500/20">
                                Model built successfully. Use the controls to navigate through {snapshots.length} steps of training.
                            </div>

                            {/* Navigation Bar */}
                            <div className="flex flex-wrap items-center justify-between gap-6 mb-8 bg-black/20 p-4 rounded-xl border border-white/5">
                                <button
                                    onClick={() => { setIsPlaying(false); setCurrentIterIndex(i => Math.max(0, i - 1)); }}
                                    disabled={currentIterIndex === 0}
                                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 disabled:opacity-50 transition-colors"
                                >
                                    <ChevronLeft size={20} /> Previous
                                </button>

                                <div className="flex-1 mx-4 max-w-lg">
                                    <input
                                        type="range"
                                        min={0} max={snapshots.length - 1}
                                        value={currentIterIndex}
                                        onChange={(e) => { setIsPlaying(false); setCurrentIterIndex(Number(e.target.value)); }}
                                        className="w-full h-3 bg-white/20 rounded-full appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400"
                                    />
                                </div>

                                <div className="font-mono text-xl text-white font-bold min-w-[150px] text-center">
                                    Iter: <span className="text-pink-400">{currentSnapshot.iter}</span> / {iterations}
                                </div>

                                <button
                                    onClick={() => setIsPlaying(!isPlaying)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-lg font-bold flex items-center gap-2 min-w-[120px] justify-center transition-colors shadow-lg shadow-red-500/20"
                                >
                                    {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                                    {isPlaying ? "Pause" : "Play"}
                                </button>
                            </div>

                            {/* Side-by-Side Charts */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Scatter Chart */}
                                <div className="space-y-4">
                                    <h3 className="text-center font-bold text-gray-400">Linear Regression Model</h3>
                                    <div className="h-[350px] bg-black/20 rounded-xl p-2 border border-white/5">
                                        <ScatterWithLine
                                            dataPoints={currentDataset.data}
                                            beta0={currentSnapshot.beta0}
                                            beta1={currentSnapshot.beta1}
                                            xLabel={currentDataset.xLabel}
                                            yLabel={currentDataset.yLabel}
                                            iteration={currentSnapshot.iter}
                                        />
                                    </div>
                                </div>

                                {/* Cost Chart */}
                                <div className="space-y-4">
                                    <h3 className="text-center font-bold text-gray-400">Cost (MSE) Reduction</h3>
                                    <div className="h-[350px] bg-black/20 rounded-xl p-2 border border-white/5">
                                        <CostChart
                                            snapshots={snapshots}
                                            currentIter={currentSnapshot.iter}
                                        />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>
                )}

            </main>
        </div>
    );
}
