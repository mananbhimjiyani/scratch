import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ icon, className = '', ...props }) => {
    return (
        <div className="relative">
            {icon && (
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">
                    {icon}
                </div>
            )}
            <input
                className={`w-full bg-slate-950 border border-slate-600 rounded-md py-2 text-sm text-slate-50 placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all ${icon ? 'pl-10' : 'pl-3'} ${className}`}
                {...props}
            />
        </div>
    );
};
