import React from 'react';
import Plot from 'react-plotly.js';

export const ServiceCenterUtilization: React.FC = () => {
    return (
        <div className="bg-gray-800 rounded-xl p-4 shadow-lg text-white">
            <h3 className="text-lg font-bold mb-2">Service Center Utilization (30 Days)</h3>
            <div className="w-full h-64">
                <Plot
                    data={[
                        {
                            x: Array.from({ length: 30 }, (_, i) => `2025-12-${i + 1}`),
                            y: Array.from({ length: 30 }, () => Math.random() * 40 + 50),
                            type: 'scatter',
                            mode: 'lines+markers',
                            marker: { color: 'cyan' },
                            name: 'Current'
                        },
                        {
                            x: Array.from({ length: 30 }, (_, i) => `2025-12-${i + 1}`),
                            y: Array.from({ length: 30 }, () => 85),
                            type: 'scatter',
                            mode: 'lines',
                            line: { dash: 'dot', color: 'green' },
                            name: 'Target'
                        }
                    ]}
                    layout={{
                        width: undefined,
                        height: 240,
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        margin: { t: 0, r: 0, l: 30, b: 30 },
                        font: { color: '#ccc' },
                        xaxis: { showgrid: false },
                        yaxis: { range: [0, 100] }
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '100%' }}
                />
            </div>
        </div>
    );
};
