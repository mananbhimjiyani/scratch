import React from 'react';
import Plot from 'react-plotly.js';

export const ManufacturingInsightsDashboard: React.FC = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 bg-gray-900 min-h-screen">

            {/* Col 1: Recurring Issues */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-6">Top Recurring Issues</h3>
                <ul className="space-y-4">
                    {[
                        { name: "Brake Wear (City)", count: 45, trend: "up" },
                        { name: "Coolant Leak", count: 32, trend: "down" },
                        { name: "Battery Drain", count: 28, trend: "up" }
                    ].map((issue, i) => (
                        <li key={i} className="flex justify-between items-center bg-gray-700/50 p-3 rounded-lg">
                            <div>
                                <p className="text-white font-medium">{issue.name}</p>
                                <span className="text-xs text-blue-400">High Confidence</span>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-bold text-white">{issue.count}</p>
                                <span className={issue.trend === 'up' ? "text-red-400 text-xs" : "text-green-400 text-xs"}>
                                    {issue.trend === 'up' ? '↑ Rising' : '↓ Falling'}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Col 2: Heatmap */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">Regional Hotspots</h3>
                <div className="h-64 bg-gray-700/30 rounded flex items-center justify-center">
                    <p className="text-gray-500">[Map Placeholder - Plotly Geo]</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="bg-gray-700/50 p-3 rounded">
                        <span className="text-gray-400 text-sm">Delhi NCR</span>
                        <p className="text-xl text-white font-bold">45 <span className="text-sm font-normal">issues</span></p>
                    </div>
                    <div className="bg-gray-700/50 p-3 rounded">
                        <span className="text-gray-400 text-sm">Mumbai</span>
                        <p className="text-xl text-white font-bold">32 <span className="text-sm font-normal">issues</span></p>
                    </div>
                </div>
            </div>

            {/* Col 3: CAPA Actions */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-6">CAPA Recommendations</h3>
                <div className="space-y-6">
                    <div className="relative pl-4 border-l-2 border-yellow-500">
                        <span className="text-xs text-yellow-500 font-bold uppercase">Pending Approval</span>
                        <h4 className="text-white font-bold mt-1">Update Diagnostic Threshold</h4>
                        <p className="text-sm text-gray-400 mt-1">12K -> 10K miles</p>
                        <p className="text-xs text-gray-500 mt-2">Impact: ₹50 Lakhs savings</p>
                        <button className="mt-3 text-xs bg-yellow-600/20 text-yellow-400 px-3 py-1 rounded hover:bg-yellow-600/30">Review</button>
                    </div>

                    <div className="relative pl-4 border-l-2 border-green-500">
                        <span className="text-xs text-green-500 font-bold uppercase">Deployed</span>
                        <h4 className="text-white font-bold mt-1">Coolant Hose Upgrade</h4>
                        <p className="text-sm text-gray-400 mt-1">Vendor: Hero Parts Ltd</p>
                        <p className="text-xs text-gray-500 mt-2">Deployed: 2 days ago</p>
                    </div>
                </div>
            </div>

        </div>
    );
};
