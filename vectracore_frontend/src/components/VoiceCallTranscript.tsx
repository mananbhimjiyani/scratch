import React, { useEffect, useRef } from 'react';
import { TranscriptLine } from '../types';

interface VoiceTranscriptProps {
    transcript: TranscriptLine[];
}

export const VoiceCallTranscript: React.FC<VoiceTranscriptProps> = ({ transcript }) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [transcript]);

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden h-[500px] flex flex-col relative w-[375px] mx-auto shadow-xl">
            {/* Mobile Header */}
            <div className="h-14 bg-slate-950 flex items-center justify-between px-4 border-b border-slate-800">
                <span className="text-slate-400 text-sm">◀ Back</span>
                <span className="text-white font-semibold">VectraCore AI</span>
                <span className="text-slate-400">⋯</span>
            </div>

            {/* Call Status Pulse */}
            <div className="h-32 flex flex-col items-center justify-center bg-slate-900 border-b border-slate-800 shrink-0">
                <span className="text-xs text-emerald-500 font-bold tracking-widest uppercase mb-2">Call In Progress</span>
                <div className="relative flex items-center justify-center w-16 h-16">
                    <span className="absolute w-full h-full rounded-full bg-emerald-500/20 animate-ping"></span>
                    <span className="absolute w-12 h-12 rounded-full bg-slate-800 border-2 border-emerald-500 flex items-center justify-center">
                        <div className="w-1 h-3 bg-white rounded-full mx-[1px] animate-[pulse_1s_ease-in-out_infinite]"></div>
                        <div className="w-1 h-4 bg-white rounded-full mx-[1px] animate-[pulse_1.5s_ease-in-out_infinite]"></div>
                        <div className="w-1 h-3 bg-white rounded-full mx-[1px] animate-[pulse_1s_ease-in-out_infinite]"></div>
                    </span>
                </div>
                <span className="text-slate-400 font-mono text-sm mt-2">00:02:45</span>
            </div>

            {/* Messaging Area */}
            <div className="flex-1 overflow-y-auto space-y-4 p-4 bg-slate-950">
                {transcript.map((line, idx) => (
                    <div key={idx} className={`flex flex-col ${line.speaker === 'Agent' ? 'items-start' : 'items-end'}`}>
                        <span className="text-[10px] text-slate-500 mb-1 px-1">{line.speaker} • {line.timestamp}</span>
                        <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${line.speaker === 'Agent'
                                ? 'bg-slate-800 text-slate-200 rounded-tl-sm border border-slate-700'
                                : 'bg-emerald-600 text-white rounded-tr-sm'
                            }`}>
                            {line.text}
                        </div>
                        {line.speaker === 'Customer' && idx === transcript.length - 1 && (
                            <span className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">✓ Customer Accepted</span>
                        )}
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            {/* Controls */}
            <div className="h-16 bg-slate-900 border-t border-slate-800 flex items-center justify-around">
                <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-white">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">🎤</div>
                </button>
                <button className="flex flex-col items-center gap-1 text-red-500">
                    <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500">✕</div>
                </button>
                <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-white">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">⌨️</div>
                </button>
            </div>
        </div>
    );
};
