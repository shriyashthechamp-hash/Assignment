import React, { useEffect, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { userService } from '../services/userService';
import { Store } from '../types';
import { RatingInput } from '../components/common/RatingInput';

export const UserStoreList: React.FC = () => {
    const [stores, setStores] = useState<Store[]>([]);
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStore, setSelectedStore] = useState<Store | null>(null);
    const [rating, setRating] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchStores();
    }, [search]);

    const fetchStores = async () => {
        try {
            const response = await userService.getStores({ search });
            setStores(response.data?.stores || []);
        } catch (error) {
            console.error('Error fetching stores:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRateStore = async (store: Store) => {
        const response = await userService.getStoreDetail(store.id);
        const storeDetail = response.data!;
        setSelectedStore(storeDetail);
        setRating(storeDetail.userRating || 0);
    };

    const handleSubmitRating = async () => {
        if (!selectedStore || rating === 0) return;

        setIsSubmitting(true);
        try {
            if (selectedStore.userRating) {
                await userService.updateRating(selectedStore.id, rating);
                alert('Rating updated successfully!');
            } else {
                await userService.submitRating(selectedStore.id, rating);
                alert('Rating submitted successfully!');
            }
            setSelectedStore(null);
            fetchStores();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to submit rating');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-8">Browse Stores</h1>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by store name or address..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="input-field max-w-md"
                />
            </div>

            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stores.map((store) => (
                        <div key={store.id} className="card">
                            <h3 className="text-xl font-bold mb-2">{store.name}</h3>
                            <p className="text-gray-600 mb-4">{store.address}</p>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">Average Rating</p>
                                    <div className="flex items-center">
                                        <span className="text-2xl font-bold text-yellow-500 mr-2">
                                            {store.averageRating}
                                        </span>
                                        <span className="text-yellow-400">★</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleRateStore(store)}
                                    className="btn-primary text-sm"
                                >
                                    Rate Store
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedStore && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full">
                        <h3 className="text-2xl font-bold mb-4">{selectedStore.name}</h3>
                        <p className="text-gray-600 mb-4">{selectedStore.address}</p>
                        <div className="mb-4">
                            <p className="text-sm text-gray-500 mb-2">Your Rating</p>
                            <RatingInput value={rating} onChange={setRating} />
                        </div>
                        <div className="flex space-x-4">
                            <button
                                onClick={handleSubmitRating}
                                disabled={isSubmitting || rating === 0}
                                className="btn-primary flex-1"
                            >
                                {isSubmitting ? 'Submitting...' : selectedStore.userRating ? 'Update Rating' : 'Submit Rating'}
                            </button>
                            <button
                                onClick={() => setSelectedStore(null)}
                                className="btn-secondary flex-1"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Layout>
    );
};
