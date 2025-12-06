import React from 'react';

interface WelcomeBannerProps {
    name: string;
    role: string;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ name, role }) => {
    return (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 mb-8 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
                <h1 className="text-3xl font-bold mb-2">
                    Welcome back, {name.split(' ')[0]} 👋
                </h1>
                <p className="text-indigo-100 text-lg max-w-2xl">
                    Here's what's happening in your store rating system today. You have full control over users, stores, and ratings.
                </p>
            </div>
        </div>
    );
};
