import React, { useState } from 'react';

export const AppointmentBookingModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [step, setStep] = useState(1);
    const [selectedCenter, setSelectedCenter] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    const centers = [
        { id: '1', name: 'Hero Service Delhi', distance: '2.5 km' },
        { id: '2', name: 'Hero Service Noida', distance: '8.0 km' }
    ];

    const slots = ['10:00 AM', '02:00 PM', '04:00 PM'];

    const handleSubmit = () => {
        // API call mock
        console.log("Booked!", { selectedCenter, selectedDate, selectedTime });
        onClose();
    };

    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                <div className="bg-gray-900 text-white rounded-xl p-6 w-full max-w-md">
                    <h2 className="text-2xl font-bold mb-4">Book Service - Step {step}/4</h2>

                    {step === 1 && (
                        <div className="space-y-4">
                            <h3 className="text-lg">Select Service Center</h3>
                            {centers.map(center => (
                                <button
                                    key={center.id}
                                    onClick={() => setSelectedCenter(center.id)}
                                    className={`w-full p-4 rounded-lg border text-left ${selectedCenter === center.id ? 'border-blue-500 bg-blue-900/20' : 'border-gray-700 hover:border-blue-500'}`}
                                >
                                    <p className="font-bold">{center.name}</p>
                                    <p className="text-sm text-gray-400">{center.distance}</p>
                                </button>
                            ))}
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4">
                            <h3 className="text-lg">Select Date</h3>
                            <input
                                type="date"
                                className="w-full bg-gray-800 border border-gray-700 rounded p-3 text-white"
                                onChange={(e) => setSelectedDate(e.target.value)}
                            />
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-4">
                            <h3 className="text-lg">Select Time</h3>
                            <div className="flex gap-2">
                                {slots.map(slot => (
                                    <button
                                        key={slot}
                                        onClick={() => setSelectedTime(slot)}
                                        className={`p-2 rounded border ${selectedTime === slot ? 'bg-blue-600 border-blue-600' : 'border-gray-600'}`}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-4 text-center">
                            <h3 className="text-xl font-bold text-green-400">Confirm Booking?</h3>
                            <p className="text-gray-300">{selectedDate} @ {selectedTime}</p>
                        </div>
                    )}

                    <div className="flex justify-between mt-8">
                        <button onClick={onClose} className="text-gray-400 hover:text-white">Cancel</button>

                        {step < 4 ? (
                            <button
                                onClick={() => setStep(step + 1)}
                                disabled={!selectedCenter && step === 1}
                                className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                            >
                                Next
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                className="bg-green-600 px-6 py-2 rounded hover:bg-green-700"
                            >
                                Confirm
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};
