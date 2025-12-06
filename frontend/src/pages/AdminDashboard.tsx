import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { adminService } from '../services/adminService';
import { DashboardStats } from '../types';
import { useAuth } from '../hooks/useAuth';
import { StatCard } from '../components/common/StatCard';
import { WelcomeBanner } from '../components/common/WelcomeBanner';
import { QuickAction } from '../components/common/QuickAction';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Users, Store, Star, UserPlus, PlusCircle, List } from 'lucide-react';

// Mock data for charts (since backend doesn't provide historical data yet)
const generateTrendData = (base: number, variance: number) => {
    return Array.from({ length: 7 }, (_, i) => ({
        value: Math.max(0, base + Math.random() * variance - variance / 2),
    }));
};

export const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await adminService.getDashboard();
                setStats(response.data!);
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (isLoading) {
        return (
            <Layout>
                <div className="flex justify-center items-center h-screen">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-7xl mx-auto">
                <Breadcrumbs />

                <WelcomeBanner
                    name={user?.name || 'Admin'}
                    role={user?.role || 'Administrator'}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard
                        title="Total Users"
                        value={stats?.totalUsers || 0}
                        icon={Users}
                        trend="+12%"
                        trendUp={true}
                        data={generateTrendData(stats?.totalUsers || 100, 20)}
                        color="#4F46E5" // Indigo
                    />
                    <StatCard
                        title="Total Stores"
                        value={stats?.totalStores || 0}
                        icon={Store}
                        trend="+5%"
                        trendUp={true}
                        data={generateTrendData(stats?.totalStores || 50, 10)}
                        color="#0EA5E9" // Sky
                    />
                    <StatCard
                        title="Total Ratings"
                        value={stats?.totalRatings || 0}
                        icon={Star}
                        trend="+24%"
                        trendUp={true}
                        data={generateTrendData(stats?.totalRatings || 500, 100)}
                        color="#F59E0B" // Amber
                    />
                </div>

                <div className="mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <PlusCircle className="w-5 h-5 mr-2 text-indigo-600" />
                        Quick Actions
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <QuickAction
                            icon={UserPlus}
                            label="Add New User"
                            onClick={() => navigate('/admin/users')} // Ideally open a modal or go to create page
                            color="bg-indigo-50 text-indigo-600"
                        />
                        <QuickAction
                            icon={Store}
                            label="Add New Store"
                            onClick={() => navigate('/admin/stores')}
                            color="bg-purple-50 text-purple-600"
                        />
                        <QuickAction
                            icon={List}
                            label="View All Users"
                            onClick={() => navigate('/admin/users')}
                            color="bg-blue-50 text-blue-600"
                        />
                        <QuickAction
                            icon={Star}
                            label="View Ratings"
                            onClick={() => navigate('/admin/stores')}
                            color="bg-amber-50 text-amber-600"
                        />
                    </div>
                </div>

                {/* Recent Activity Section (Mocked for visual completeness) */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="font-bold text-gray-900">System Overview</h3>
                        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                            View Report
                        </button>
                    </div>
                    <div className="p-6">
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <div className="flex items-center space-x-3">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                        <span className="text-sm text-gray-600">System operational and running smoothly</span>
                                    </div>
                                    <span className="text-xs text-gray-400">Just now</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};
