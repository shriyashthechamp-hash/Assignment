import React from 'react';
import { LucideIcon } from 'lucide-react';

interface QuickActionProps {
    icon: LucideIcon;
    label: string;
    onClick: () => void;
    color?: string;
}

export const QuickAction: React.FC<QuickActionProps> = ({
    icon: Icon,
    label,
    onClick,
    color = 'bg-indigo-50 text-indigo-600',
}) => {
    return (
        <button
            onClick={onClick}
            className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200 group w-full"
        >
            <div className={`p-3 rounded-full ${color} mb-3 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-600 transition-colors">
                {label}
            </span>
        </button>
    );
};
