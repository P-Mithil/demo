
"use client";

import {
    Chart as ChartJS,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    ChartData,
    ChartOptions
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';
import { DataPoint } from '@/lib/datasets';
import { useMemo } from 'react';

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend);

interface ScatterWithLineProps {
    dataPoints: DataPoint[];
    beta0: number;
    beta1: number;
    xLabel: string;
    yLabel: string;
    iteration: number;
}

export function ScatterWithLine({ dataPoints, beta0, beta1, xLabel, yLabel, iteration }: ScatterWithLineProps) {

    const chartData: ChartData<'scatter' | 'line'> = useMemo(() => {
        // Generate line points (min x and max x)
        const xs = dataPoints.map(p => p.x);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);

        // Add some padding to the line drawing range
        const range = maxX - minX;
        const lineStart = minX - range * 0.1;
        const lineEnd = maxX + range * 0.1;

        return {
            datasets: [
                {
                    label: 'Data Points',
                    data: dataPoints.map(p => ({ x: p.x, y: p.y })),
                    backgroundColor: '#2cc0ff', // Teal
                    pointRadius: 6,
                    pointHoverRadius: 8,
                },
                {
                    type: 'line' as const,
                    label: `Model (Iter ${iteration})`,
                    data: [
                        { x: lineStart, y: beta0 + beta1 * lineStart },
                        { x: lineEnd, y: beta0 + beta1 * lineEnd }
                    ],
                    borderColor: '#FF6B6B', // Pink
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: false,
                    tension: 0
                }
            ]
        };
    }, [dataPoints, beta0, beta1, iteration]);

    const options: ChartOptions<'scatter'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: { color: '#e5e7eb' },
                position: 'top'
            },
            tooltip: {
                callbacks: {
                    label: (ctx) => `(${ctx.parsed.x}, ${ctx.parsed.y})`
                }
            }
        },
        scales: {
            x: {
                title: { display: true, text: xLabel, color: '#9ca3af' },
                grid: { color: '#ffffff10' },
                ticks: { color: '#9ca3af' }
            },
            y: {
                title: { display: true, text: yLabel, color: '#9ca3af' },
                grid: { color: '#ffffff10' },
                ticks: { color: '#9ca3af' }
            }
        },
        animation: {
            duration: 0 // Disable internal chart animation for performance during rapid playback
        }
    };

    return (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        <div className="w-full h-[400px]">
            <Scatter data={chartData as any} options={options} />
        </div>
    );
}
