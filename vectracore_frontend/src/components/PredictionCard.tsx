import React from 'react';
import { Prediction } from '../types';
import { Button } from './ui/Button';


interface PredictionCardProps {
    prediction: Prediction;
    onScheduleClick: () => void;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({ prediction, onScheduleClick }) => {
    const { vehicle_id, component, failure_probability, remaining_useful_life_days } = prediction;

    const percentage = Math.round(failure_probability * 100);

    // Color logic based on Spec Component 2
    let strokeColor = 'text-green-500';
    if (percentage > 75) strokeColor = 'text-red-500';
    else if (percentage > 50) strokeColor = 'text-amber-500';

    // Circular logic
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-4 w-[320px] shadow-sm flex flex-col gap-4 relative">
            <div>
                <h4 className="text-white text-base font-semibold">Vehicle ID: {vehicle_id}</h4>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative w-[120px] h-[120px] flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                        {/* Background Circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            stroke="#334155"
                            strokeWidth="8"
                            fill="transparent"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            strokeLinecap="round"
                            className={strokeColor}
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">{percentage}%</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-lg font-bold text-white">{component}</span>
                    <span className="text-xs text-slate-400 uppercase tracking-wide">Failure Probability</span>
                    <div className="mt-2 text-slate-300 text-sm">RUL: <span className="text-white font-semibold">{remaining_useful_life_days} days</span></div>
                </div>
            </div>

            <Button onClick={onScheduleClick} className="w-full justify-between group">
                Schedule Service <span className="group-hover:translate-x-1 transition-transform">➜</span>
            </Button>

            <div className="border-t border-slate-700 pt-2 flex items-center gap-2">
                <span className="text-slate-500 text-[11px]">ⓘ Model v2.1.3</span>
            </div>
        </div>
    );
};
