import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { PredictionCard } from './components/PredictionCard';
import { AppointmentBookingModal } from './components/AppointmentBookingModal';
import { VoiceCallTranscript } from './components/VoiceCallTranscript';
import { ManufacturingInsightsDashboard } from './components/ManufacturingInsightsDashboard';
import { ServiceCenterUtilization } from './components/ServiceCenterUtilization';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Badge } from './components/ui/Badge';
import { Search, User, Bell, Menu } from 'lucide-react';
import './index.css';

const App = () => {
    const [showModal, setShowModal] = useState(false);
    const [activeTab, setActiveTab] = useState<'service' | 'manufacturing'>('service');

    const prediction = {
        vehicle_id: "HERO123456",
        component: "Brake System",
        failure_probability: 0.85,
        confidence_score: 0.92,
        remaining_useful_life_days: 7,
        recommended_action: "Service",
        severity: "HIGH" as const
    };

    const transcript = [
        { speaker: 'Agent' as const, text: "Namaste Rajesh, Aapka Hero vehicle ka brake service ki zaroorat hai...", timestamp: "10:30 AM" },
        { speaker: 'Customer' as const, text: "Theek hai, kab appointment ho sakta hai?", timestamp: "10:31 AM" },
        { speaker: 'Agent' as const, text: "Aapke liye 3 slots available hain. Tuesday 10 AM, Wednesday 2 PM ya Thursday 9 AM?", timestamp: "10:31 AM" },
        { speaker: 'Customer' as const, text: "Wednesday wala theek hai", timestamp: "10:32 AM" }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-700 bg-slate-950 flex-col hidden lg:flex">
                <div className="h-16 flex items-center px-6 border-b border-slate-700">
                    <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent">VectraCore™</span>
                </div>
                <nav className="p-4 space-y-2">
                    <Button variant={activeTab === 'service' ? 'primary' : 'ghost'} className="w-full justify-start" onClick={() => setActiveTab('service')}>
                        Service Dashboard
                    </Button>
                    <Button variant={activeTab === 'manufacturing' ? 'primary' : 'ghost'} className="w-full justify-start" onClick={() => setActiveTab('manufacturing')}>
                        Manufacturing Insights
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">Settings</Button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">

                {/* Header */}
                <header className="h-16 border-b border-slate-700 bg-slate-950 flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" className="lg:hidden p-0 w-8 h-8"><Menu /></Button>
                        <div className="text-sm text-slate-400">Delhi NCR Service Center</div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Input placeholder="Search..." icon={<Search className="w-4 h-4" />} className="w-64 hidden md:block" />
                        <Button variant="ghost" className="p-0 w-8 h-8 rounded-full border border-slate-700"><Bell className="w-4 h-4" /></Button>
                        <Button variant="ghost" className="p-0 w-8 h-8 rounded-full bg-slate-800"><User className="w-4 h-4" /></Button>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-6 space-y-8">
                    {/* KPI Cards */}
                    {activeTab === 'service' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-slate-800 p-4 border border-slate-600 rounded-lg shadow-sm">
                                <span className="text-slate-400 text-sm">Appointments Today</span>
                                <div className="text-3xl font-bold text-white mt-1">8 <span className="text-emerald-500 text-sm font-normal">▲ +2</span></div>
                            </div>
                            <div className="bg-slate-800 p-4 border border-slate-600 rounded-lg shadow-sm">
                                <span className="text-slate-400 text-sm">In Progress</span>
                                <div className="text-3xl font-bold text-white mt-1">3</div>
                            </div>
                            <div className="bg-slate-800 p-4 border border-slate-600 rounded-lg shadow-sm">
                                <span className="text-slate-400 text-sm">Revenue (Today)</span>
                                <div className="text-3xl font-bold text-white mt-1">₹28K <span className="text-emerald-500 text-sm font-normal">▲ 5%</span></div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'service' && (
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
                            {/* Active Failures Column */}
                            <div className="xl:col-span-2 space-y-6">
                                <h2 className="text-lg font-semibold flex items-center gap-2">Active Predictions <Badge status="neutral" text="Live" /></h2>

                                {/* List of Cards */}
                                <div className="flex flex-wrap gap-6">
                                    <PredictionCard prediction={prediction} onScheduleClick={() => setShowModal(true)} />
                                    <PredictionCard prediction={{ ...prediction, vehicle_id: "HERO999", component: "Coolant", failure_probability: 0.32, severity: "LOW" }} onScheduleClick={() => { }} />
                                </div>

                                {/* Utilization Chart */}
                                <div className="mt-8">
                                    <h2 className="text-lg font-semibold mb-4">Utilization Trend</h2>
                                    <ServiceCenterUtilization />
                                </div>
                            </div>

                            {/* Voice Agent Sidebar */}
                            <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                                <h2 className="text-sm font-bold text-slate-400 mb-4 uppercase">Live Engagement</h2>
                                <VoiceCallTranscript transcript={transcript} />
                            </div>
                        </div>
                    )}

                    {activeTab === 'manufacturing' && (
                        <ManufacturingInsightsDashboard />
                    )}
                </div>
            </main>

            {showModal && <AppointmentBookingModal onClose={() => setShowModal(false)} />}
        </div>
    );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
