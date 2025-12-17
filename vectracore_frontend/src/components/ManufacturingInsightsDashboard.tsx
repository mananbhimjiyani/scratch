import React from 'react';


export const ManufacturingInsightsDashboard: React.FC = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Col 1: Top 10 Issues */}
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-600 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Top 10 Recurring Issues</h3>
                <ul className="space-y-6">
                    {[
                        { name: "1. Brake Wear", count: 45, trend: "up", pct: 65, color: "bg-red-500" },
                        { name: "2. Coolant Leak", count: 32, trend: "down", pct: 45, color: "bg-amber-500" },
                        { name: "3. Battery Drain", count: 28, trend: "neutral", pct: 40, color: "bg-amber-500" },
                        { name: "4. AC Failure", count: 18, trend: "down", pct: 25, color: "bg-emerald-500" }
                    ].map((issue, i) => (
                        <li key={i}>
                            <div className="flex justify-between mb-1">
                                <span className="text-white font-medium">{issue.name}</span>
                                <div className="text-right">
                                    <span className="text-white font-bold">{issue.count} cases</span>
                                    <span className={`text-xs ml-2 ${issue.trend === 'up' ? 'text-red-400' : issue.trend === 'down' ? 'text-emerald-400' : 'text-slate-400'}`}>
                                        {issue.trend === 'up' ? '↑↑' : issue.trend === 'down' ? '↓' : '↔'}
                                    </span>
                                </div>
                            </div>
                            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div className={`h-full ${issue.color}`} style={{ width: `${issue.pct}%` }}></div>
                            </div>
                        </li>
                    ))}
                </ul>
                <button className="text-cyan-500 text-sm mt-4 hover:underline">Show 6 more ▼</button>
            </div>

            {/* Col 2: Heatmap */}
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-600 shadow-sm flex flex-col">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Geographic Hotspots</h3>
                <div className="flex-1 bg-slate-900 rounded border border-slate-700 relative flex items-center justify-center overflow-hidden">
                    {/* Abstract Map Nodes */}
                    <div className="absolute top-1/4 left-1/3 w-24 h-24 bg-red-500/20 rounded-full blur-xl"></div>
                    <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-amber-500/20 rounded-full blur-xl"></div>

                    <div className="relative z-10 text-center">
                        <p className="text-slate-500 text-xs">[Interactive India Map]</p>
                        <div className="mt-4 flex gap-2 justify-center">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            <span className="text-xs text-slate-400">Delhi (45)</span>
                        </div>
                        <div className="flex gap-2 justify-center">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            <span className="text-xs text-slate-400">Mumbai (32)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Col 3: CAPA Pipeline */}
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-600 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">CAPA Action Pipeline</h3>
                <div className="space-y-4">
                    <div className="bg-slate-900 p-4 rounded border-l-4 border-emerald-500">
                        <div className="flex justify-between items-start">
                            <h4 className="font-bold text-white">Brake Spec Update</h4>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/30"></span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">Status: Approved</p>
                        <p className="text-xs text-slate-500 mt-2">Deploying: Dec 20</p>
                    </div>

                    <div className="bg-slate-900 p-4 rounded border-l-4 border-amber-500">
                        <div className="flex justify-between items-start">
                            <h4 className="font-bold text-white">Battery Fix</h4>
                            <span className="w-2 h-2 rounded-full bg-amber-500 ring-2 ring-amber-500/30"></span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">Status: Pending Review</p>
                        <p className="text-xs text-slate-500 mt-2">Review by: Dec 22</p>
                    </div>

                    <div className="bg-slate-900 p-4 rounded border-l-4 border-cyan-500">
                        <div className="flex justify-between items-start">
                            <h4 className="font-bold text-white">Supplier Audit</h4>
                            <span className="w-2 h-2 rounded-full bg-cyan-500 ring-2 ring-cyan-500/30"></span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">Status: In Progress</p>
                        <p className="text-xs text-slate-500 mt-2">Started: Dec 15</p>
                    </div>
                </div>
                <button className="text-cyan-500 text-sm mt-4 w-full text-right hover:underline">View All CAPAs →</button>
            </div>

        </div>
    );
};
