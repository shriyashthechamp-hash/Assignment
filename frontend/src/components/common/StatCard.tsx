import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: string;
    trendUp?: boolean;
    data: { value: number }[];
    color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    icon: Icon,
    trend,
    trendUp = true,
    data,
    color = '#4F46E5', // Default Indigo
}) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                    <h3 className="text-3xl font-bold text-gray-900 tracking-tight">
                        {value}
                    </h3>
                </div>
                <div className={`p-3 rounded-lg bg-opacity-10 ${trendUp ? 'bg-green-50' : 'bg-red-50'}`}>
                    <Icon
                        className={`w-6 h-6 ${trendUp ? 'text-green-600' : 'text-red-500'}`}
                        strokeWidth={2}
                    />
                </div>
            </div>

            <div className="h-16 w-full mb-2">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Tooltip cursor={false} content={<></>} />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke={color}
                            strokeWidth={2}
                            fillOpacity={1}
                            fill={`url(#gradient-${title})`}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {trend && (
                <div className="flex items-center text-sm">
                    <span
                        className={`font-medium ${trendUp ? 'text-green-600' : 'text-red-600'
                            }`}
                    >
                        {trend}
                    </span>
                    <span className="text-gray-400 ml-2">vs last month</span>
                </div>
            )}
        </div>
    );
};
