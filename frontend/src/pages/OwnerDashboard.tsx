import React, { useEffect, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { ownerService } from '../services/ownerService';
import { OwnerDashboard as OwnerDashboardType } from '../types';

export const OwnerDashboard: React.FC = () => {
    const [dashboard, setDashboard] = useState<OwnerDashboardType | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await ownerService.getDashboard();
                setDashboard(response.data!);
            } catch (error) {
                console.error('Error fetching dashboard:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (isLoading) {
        return (
            <Layout>
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-8">Store Owner Dashboard</h1>

            {dashboard && (
                <>
                    <div className="card mb-8">
                        <h2 className="text-2xl font-bold mb-4">{dashboard.store.name}</h2>
                        <p className="text-gray-600 mb-4">{dashboard.store.address}</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-500">Average Rating</p>
                                <p className="text-4xl font-bold text-yellow-500">
                                    {dashboard.averageRating} ★
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Ratings</p>
                                <p className="text-4xl font-bold text-primary-600">
                                    {dashboard.totalRatings}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-xl font-bold mb-4">Customer Ratings</h3>
                        {dashboard.ratings.length === 0 ? (
                            <p className="text-gray-500">No ratings yet</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Customer Name
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Email
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Rating
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Date
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {dashboard.ratings.map((rating) => (
                                            <tr key={rating.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {rating.userName}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {rating.userEmail}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-yellow-500 font-bold">
                                                        {rating.rating} ★
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(rating.createdAt).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </Layout>
    );
};
