import React from 'react';

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
    return (
        <div className={`bg-slate-800 border border-slate-600 rounded-lg shadow-sm ${className}`}>
            {children}
        </div>
    );
};
