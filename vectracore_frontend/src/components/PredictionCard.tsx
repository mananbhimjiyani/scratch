import React from 'react';
import { Prediction } from '../types';

interface PredictionCardProps {
    prediction: Prediction;
    onScheduleClick: () => void;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({ prediction, onScheduleClick }) => {
    const { component, failure_probability, remaining_useful_life_days, severity } = prediction;

    const percentage = Math.round(failure_probability * 100);
    const color = percentage > 75 ? 'text-red-500' : percentage > 50 ? 'text-yellow-500' : 'text-green-500';
    const strokeColor = percentage > 75 ? 'stroke-red-500' : percentage > 50 ? 'stroke-yellow-500' : 'stroke-green-500';

    return (
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg text-white max-w-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">{component}</h3>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${severity === 'HIGH' ? 'bg-red-900 text-red-100' : 'bg-green-900 text-green-100'}`}>
                    {severity}
                </span>
            </div>

            <div className="flex justify-center mb-6 relative">
                <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-gray-700"
                    />
                    <circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={377}
                        strokeDashoffset={377 - (377 * percentage) / 100}
                        className={strokeColor}
                    />
                </svg>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className={`text-3xl font-bold ${color}`}>{percentage}%</span>
                    <p className="text-xs text-gray-400">Probability</p>
                </div>
            </div>

            <div className="text-center mb-6">
                <p className="text-gray-400 text-sm">Est. Remaining Life</p>
                <p className="text-2xl font-semibold">{remaining_useful_life_days} Days</p>
            </div>

            <button
                onClick={onScheduleClick}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors duration-200"
            >
                Schedule Service
            </button>
        </div>
    );
};
