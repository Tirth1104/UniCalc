import React, { useMemo, useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import * as math from 'mathjs';
import { ZoomIn, ZoomOut } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const Graph = ({ expression }) => {
    const [range, setRange] = useState(10); // Default -10 to 10

    const options = {
        responsive: true,
        maintainAspectRatio: false, // Important for layout
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: 'gray' // Dynamic color would be better
                }
            },
            title: {
                display: true,
                text: 'Function Plot',
                color: 'gray'
            },
        },
        scales: {
            x: {
                grid: { color: 'rgba(200, 200, 200, 0.2)' },
                ticks: { color: 'gray' }
            },
            y: {
                grid: { color: 'rgba(200, 200, 200, 0.2)' },
                ticks: { color: 'gray' }
            }
        }
    };

    const data = useMemo(() => {
        const labels = [];
        const points = [];

        try {
            if (!expression) throw new Error('No expression');

            const compiled = math.compile(expression);
            // Generate points based on dynamic range
            // Keep roughly 50-100 points for smooth curve regardless of zoom
            const step = range / 25;

            for (let x = -range; x <= range; x += step) {
                // Formatting label to avoid long decimals
                const labelX = Number.isInteger(x) ? x.toString() : x.toFixed(1);
                labels.push(labelX);
                try {
                    // Handle f(x) implication or just expression with 'x'
                    let scope = { x };
                    let y = compiled.evaluate(scope);
                    points.push(y);
                } catch (e) {
                    points.push(null);
                }
            }
        } catch (error) {
            // if expression is invalid or empty, return empty data
        }

        return {
            labels,
            datasets: [
                {
                    label: `f(x) = ${expression || ''}`,
                    data: points,
                    borderColor: 'rgb(53, 162, 235)',
                    backgroundColor: 'rgba(53, 162, 235, 0.5)',
                    tension: 0.4, // Smooth curve
                    pointRadius: 2, // Smaller points for smoother look
                },
            ],
        };
    }, [expression, range]);

    return (
        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-xl shadow-inner flex flex-col gap-4">
            <div className="h-64 md:h-80 w-full">
                <Line options={options} data={data} />
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center gap-4 px-2">
                <ZoomIn size={20} className="text-gray-500 dark:text-gray-400" />
                <input
                    type="range"
                    min="2"
                    max="50"
                    step="1"
                    value={range}
                    onChange={(e) => setRange(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-500"
                />
                <ZoomOut size={20} className="text-gray-500 dark:text-gray-400" />
                <span className="text-xs font-mono text-gray-500 w-16 text-right">Running: ±{range}</span>
            </div>
        </div>
    );
};

export default Graph;
