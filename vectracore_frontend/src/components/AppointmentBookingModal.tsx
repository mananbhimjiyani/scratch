import React, { useState } from 'react';
import { Button } from './ui/Button';


export const AppointmentBookingModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [step, setStep] = useState(1);
    const [selectedCenter, setSelectedCenter] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    // Mock data matching Wireframe 2
    const centers = [
        { id: '1', name: 'Delhi NCR Service Center', address: 'Faridabad Road, Delhi', distance: '15 km', avail: 2, util: 72 },
        { id: '2', name: 'Faridabad Service Center', address: 'GT Karnal Road', distance: '25 km', avail: 4, util: 65 },
        { id: '3', name: 'Gurugram Service Center', address: 'MG Road', distance: '18 km', avail: 1, util: 88 },
    ];

    const slots = [
        { time: '10:00 AM', status: 'avail' },
        { time: '11:00 AM', status: 'avail' },
        { time: '02:00 PM', status: 'avail' },
        { time: '03:00 PM', status: 'avail' },
        { time: '04:00 PM', status: 'full' },
    ];

    const handleNext = () => setStep((s: number) => s + 1);
    const handlePrev = () => setStep((s: number) => s - 1);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-slate-950 border border-slate-600 rounded-xl shadow-2xl w-full max-w-[600px] overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-white">Appointment Booking</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl">×</button>
                </div>

                {/* Body */}
                <div className="p-6 min-h-[400px]">
                    <p className="text-sm text-cyan-500 font-medium mb-4 uppercase">Step {step} of 4:
                        {step === 1 && " Select Service Center"}
                        {step === 2 && " Select Date"}
                        {step === 3 && " Select Time Slot"}
                        {step === 4 && " Confirm Booking"}
                    </p>

                    {step === 1 && (
                        <div className="space-y-3">
                            <p className="text-slate-300 mb-2">Showing 3 nearby centers:</p>
                            {centers.map(center => (
                                <div
                                    key={center.id}
                                    onClick={() => setSelectedCenter(center.id)}
                                    className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedCenter === center.id ? 'border-cyan-500 bg-cyan-950/20' : 'border-slate-700 bg-slate-900 hover:border-slate-500'}`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-semibold text-white">{center.name}</h3>
                                            <p className="text-sm text-slate-400">{center.address}</p>
                                        </div>
                                        {selectedCenter === center.id && <span className="text-cyan-500">✓</span>}
                                    </div>
                                    <div className="mt-3 flex gap-4 text-xs text-slate-400">
                                        <span>Dist: {center.distance}</span>
                                        <span>•</span>
                                        <span>Tech Avail: {center.avail}</span>
                                        <span>•</span>
                                        <span className={center.util > 80 ? 'text-amber-500' : 'text-emerald-500'}>Util: {center.util}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {step === 2 && (
                        <div className="flex flex-col items-center">
                            <h3 className="text-lg text-white mb-4">December 2025</h3>
                            <div className="grid grid-cols-7 gap-2 w-full max-w-[400px]">
                                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <span key={d} className="text-center text-slate-500 text-sm font-bold">{d}</span>)}

                                {/* Mock Calendar Grid */}
                                {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                                    <button
                                        key={day}
                                        onClick={() => setSelectedDate(`2025-12-${day}`)}
                                        disabled={day < 17}
                                        className={`h-10 w-10 rounded-full flex items-center justify-center text-sm
                                    ${selectedDate === `2025-12-${day}` ? 'bg-cyan-500 text-white font-bold' :
                                                day < 17 ? 'text-slate-700 cursor-not-allowed' : 'text-slate-300 hover:bg-slate-800 bg-slate-900'}
                                `}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div>
                            <h3 className="text-white mb-4">Available Slots for Wednesday, Dec 20</h3>
                            <div className="flex flex-wrap gap-2">
                                {slots.map(s => (
                                    <button
                                        key={s.time}
                                        disabled={s.status === 'full'}
                                        onClick={() => setSelectedTime(s.time)}
                                        className={`px-4 py-2 rounded-md border text-sm transition-all
                                    ${s.status === 'full' ? 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed' :
                                                selectedTime === s.time ? 'bg-cyan-500 border-cyan-500 text-white shadow-lg shadow-cyan-500/20' :
                                                    'bg-transparent border-slate-600 text-slate-300 hover:border-cyan-500'}
                                `}
                                    >
                                        {s.time} {s.status === 'full' && '(Full)'}
                                    </button>
                                ))}
                            </div>
                            <div className="mt-8 p-4 bg-slate-900 rounded border border-slate-700">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-400">Est. Duration</span>
                                    <span className="text-white">45 min</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">Est. Cost</span>
                                    <span className="text-white">₹2,400</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">
                            <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">Booking Summary</h3>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between"><span className="text-slate-400">Service Center:</span> <span className="text-white">{centers.find(c => c.id === selectedCenter)?.name || 'Delhi NCR Service Center'}</span></div>
                                <div className="flex justify-between"><span className="text-slate-400">Date:</span> <span className="text-white">{selectedDate ? new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : 'Wed, Dec 20, 2025'}</span></div>
                                <div className="flex justify-between"><span className="text-slate-400">Time:</span> <span className="text-white">{selectedTime || '2:00 PM'}</span></div>
                                <div className="flex justify-between"><span className="text-slate-400">Technician:</span> <span className="text-white">Rajesh Singh (L2)</span></div>

                                <div className="pt-2 border-t border-slate-800">
                                    <p className="text-slate-400 mb-2">Parts to be replaced:</p>
                                    <ul className="list-disc list-inside text-slate-300 pl-2">
                                        <li>Brake Pads (OEM)</li>
                                        <li>Brake Disc</li>
                                    </ul>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col gap-2">
                                <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                                    <input type="checkbox" defaultChecked className="accent-cyan-500" />
                                    I confirm this booking
                                </label>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-slate-700 bg-slate-900/50 flex justify-between">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>

                    <div className="flex gap-3">
                        {step > 1 && <Button variant="secondary" onClick={handlePrev}>Previous</Button>}

                        {step < 4 ? (
                            <Button onClick={handleNext} disabled={(step === 1 && !selectedCenter) || (step === 2 && !selectedDate) || (step === 3 && !selectedTime)}>
                                Next ➜
                            </Button>
                        ) : (
                            <Button onClick={onClose} className="bg-emerald-600 hover:bg-emerald-700">
                                Confirm ✓
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
