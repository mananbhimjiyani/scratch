import React from 'react';
import Plot from 'react-plotly.js';

export const ServiceCenterUtilization: React.FC = () => {
    return (
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-600 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Service Center Utilization (30 Days)</h3>
            <div className="w-full h-64">
                <Plot
                    data={[
                        {
                            x: Array.from({ length: 30 }, (_, i) => `Dec ${i + 1}`),
                            y: Array.from({ length: 30 }, () => Math.floor(Math.random() * (85 - 60 + 1) + 60)),
                            type: 'scatter',
                            mode: 'lines+markers',
                            marker: { color: '#06B6D4', size: 6 }, // cyan-500
                            line: { color: '#06B6D4', width: 2 },
                            name: 'Current',
                            fill: 'tonexty',
                            fillcolor: 'rgba(6, 182, 212, 0.1)'
                        },
                        {
                            x: Array.from({ length: 30 }, (_, i) => `Dec ${i + 1}`),
                            y: Array.from({ length: 30 }, () => 85),
                            type: 'scatter',
                            mode: 'lines',
                            line: { dash: 'dot', color: '#10B981', width: 2 }, // emerald-500
                            name: 'Target (85%)'
                        }
                    ]}
                    layout={{
                        width: undefined,
                        height: 240,
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        margin: { t: 10, r: 10, l: 30, b: 30 },
                        font: { color: '#94A3B8', family: 'Inter' },
                        xaxis: {
                            showgrid: false,
                            linecolor: '#475569'
                        },
                        yaxis: {
                            range: [0, 100],
                            gridcolor: '#334155'
                        },
                        legend: {
                            orientation: 'h',
                            y: -0.2
                        }
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '100%' }}
                />
            </div>
        </div>
    );
};
