
"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ChartData,
    ChartOptions
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Snapshot } from '@/lib/linearRegression';
import { useMemo } from 'react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface CostChartProps {
    snapshots: Snapshot[];
    currentIter: number;
}

export function CostChart({ snapshots, currentIter }: CostChartProps) {

    const chartData: ChartData<'line'> = useMemo(() => {
        // We might have many points, let's downsample if needed or show all
        // For N=1000 showing all is fine for modern canvas
        return {
            labels: snapshots.map(s => s.iter),
            datasets: [
                {
                    label: 'MSE Cost',
                    data: snapshots.map(s => s.cost),
                    borderColor: '#2cc0ff',
                    backgroundColor: '#2cc0ff20',
                    borderWidth: 2,
                    pointRadius: (ctx) => {
                        // Highlight current iteration point
                        const index = ctx.dataIndex;
                        return snapshots[index].iter === currentIter ? 6 : 0;
                    },
                    pointBackgroundColor: '#FF6B6B',
                    fill: true,
                    tension: 0.1
                }
            ]
        };
    }, [snapshots, currentIter]);

    const options: ChartOptions<'line'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            title: { display: true, text: 'Cost (MSE) vs Iteration', color: '#e5e7eb' },
            tooltip: {
                mode: 'index',
                intersect: false,
            }
        },
        scales: {
            x: {
                title: { display: true, text: 'Iteration', color: '#9ca3af' },
                grid: { color: '#ffffff10' },
                ticks: { color: '#9ca3af', maxTicksLimit: 10 }
            },
            y: {
                title: { display: true, text: 'Cost', color: '#9ca3af' },
                grid: { color: '#ffffff10' },
                ticks: { color: '#9ca3af' },
                beginAtZero: true
            }
        },
        animation: { duration: 0 }
    };

    return (
        <div className="w-full h-[250px]">
            <Line data={chartData} options={options} />
        </div>
    );
}
