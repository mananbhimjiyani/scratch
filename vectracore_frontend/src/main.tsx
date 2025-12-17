import React from 'react';
import ReactDOM from 'react-dom/client';
import { PredictionCard } from './components/PredictionCard';
import { AppointmentBookingModal } from './components/AppointmentBookingModal';
import { VoiceCallTranscript } from './components/VoiceCallTranscript';
import { ManufacturingInsightsDashboard } from './components/ManufacturingInsightsDashboard';
import { ServiceCenterUtilization } from './components/ServiceCenterUtilization';
import './index.css';

const App = () => {
    const [showModal, setShowModal] = React.useState(false);

    // Mock Data
    const prediction = {
        vehicle_id: "HERO1",
        component: "Brake System",
        failure_probability: 0.85,
        confidence_score: 0.92,
        remaining_useful_life_days: 7,
        recommended_action: "Service",
        severity: "HIGH" as const
    };

    const transcript = [
        { speaker: 'Agent' as const, text: "Namaste Rajesh, Aapka Hero vehicle...", timestamp: "10:30 AM" },
        { speaker: 'Customer' as const, text: "Haan boliye", timestamp: "10:30 AM" },
        { speaker: 'Agent' as const, text: "Brake pads wearing fast. Appointment book karein?", timestamp: "10:31 AM" }
    ];

    return (
        <div className="min-h-screen bg-black text-white p-8">
            <header className="mb-8 border-b border-gray-800 pb-4">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    VectraCore™ Dashboard
                </h1>
                <p className="text-gray-400">Responsible Automotive Intelligence Network</p>
            </header>

            <main className="space-y-12">

                {/* Section 1: Technician View */}
                <section>
                    <h2 className="text-2xl font-semibold mb-6">Technician Workspace</h2>
                    <div className="flex flex-wrap gap-8">
                        <PredictionCard
                            prediction={prediction}
                            onScheduleClick={() => setShowModal(true)}
                        />
                        <div className="flex-1 max-w-xl">
                            <VoiceCallTranscript transcript={transcript} />
                        </div>
                    </div>
                </section>

                {/* Section 2: Manager View */}
                <section>
                    <h2 className="text-2xl font-semibold mb-6">Service Center Analytics</h2>
                    <div className="max-w-4xl">
                        <ServiceCenterUtilization />
                    </div>
                </section>

                {/* Section 3: Manufacturing View */}
                <section>
                    <h2 className="text-2xl font-semibold mb-6">Manufacturing Intelligence</h2>
                    <ManufacturingInsightsDashboard />
                </section>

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
