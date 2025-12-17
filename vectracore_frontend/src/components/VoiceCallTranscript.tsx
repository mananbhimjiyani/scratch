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
        <div className="bg-gray-900 rounded-xl p-4 h-96 flex flex-col border border-gray-800">
            <h3 className="text-white font-bold mb-4 border-b border-gray-700 pb-2">Live Call Transcript</h3>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {transcript.map((line, idx) => (
                    <div key={idx} className={`flex ${line.speaker === 'Agent' ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-[80%] rounded-lg p-3 ${line.speaker === 'Agent' ? 'bg-blue-900/50 text-blue-100 rounded-tl-none' : 'bg-green-900/50 text-green-100 rounded-tr-none'}`}>
                            <div className="flex justify-between items-baseline mb-1">
                                <span className="text-xs font-bold opacity-75">{line.speaker}</span>
                                <span className="text-[10px] opacity-50 ml-2">{line.timestamp}</span>
                            </div>
                            <p className="text-sm">{line.text}</p>
                        </div>
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            <div className="mt-4 pt-4 border-t border-gray-800 flex justify-between">
                <button className="text-gray-400 text-xs hover:text-white">Copy Transcript</button>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="text-xs text-red-500 font-mono">LIVE RECORDING</span>
                </div>
            </div>
        </div>
    );
};
