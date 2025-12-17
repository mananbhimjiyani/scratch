import React from 'react';

interface BadgeProps {
    status: 'success' | 'pending' | 'failed' | 'neutral' | 'high' | 'medium' | 'low';
    text: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, text }) => {


    // If status is high/medium/low, we use the simpler block style from the spec card?
    // Spec says: "Success: Green background" for Status Badge Component 4
    // Let's adhere to Component 4 spec mostly but support the Card pill too.

    // Refined for "Component 4: Status Badge"
    const comp4Styles = {
        success: "bg-emerald-500 text-white", // Spec says green background
        pending: "bg-amber-500 text-white",
        failed: "bg-red-500 text-white",
        neutral: "bg-slate-600 text-slate-200",
        high: "bg-red-500 text-white",
        medium: "bg-amber-500 text-white",
        low: "bg-emerald-500 text-white"
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${comp4Styles[status]}`}>
            {status === 'success' && "✓"}
            {status === 'pending' && "⏱"}
            {status === 'failed' && "✗"}
            {status === 'neutral' && "ℹ"}
            {text}
        </span>
    );
};
