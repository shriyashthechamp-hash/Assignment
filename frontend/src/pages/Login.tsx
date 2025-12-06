import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Layout } from '../components/layout/Layout';

export const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login, user } = useAuth();
    const navigate = useNavigate();

    React.useEffect(() => {
        if (user) {
            if (user.role === 'ADMIN') navigate('/admin/dashboard');
            else if (user.role === 'STORE_OWNER') navigate('/owner/dashboard');
            else navigate('/user/stores');
        }
    }, [user, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        localStorage.removeItem('demo_mode');

        try {
            await login(email, password);
        } catch (err: any) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || err.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDemoLogin = async (role: 'admin' | 'owner' | 'user') => {
        setIsLoading(true);
        setError('');
        localStorage.setItem('demo_mode', 'true');
        try {
            await login(`${role}@demo.com`, 'password');
        } catch (err: any) {
            console.error('Demo login error:', err);
            // Show the actual error message to help debugging
            setError(`Demo login failed: ${err.message || JSON.stringify(err)}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-md mx-auto mt-16">
                <div className="card">
                    <h2 className="text-3xl font-bold text-center mb-6">Login</h2>
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 break-words">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-field"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-primary w-full"
                        >
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Or try Demo Mode</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <button
                            onClick={() => handleDemoLogin('admin')}
                            disabled={isLoading}
                            className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors text-sm font-medium"
                        >
                            Demo Admin
                        </button>
                        <button
                            onClick={() => handleDemoLogin('owner')}
                            disabled={isLoading}
                            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium"
                        >
                            Demo Store Owner
                        </button>
                        <button
                            onClick={() => handleDemoLogin('user')}
                            disabled={isLoading}
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                            Demo User
                        </button>
                    </div>

                    <p className="mt-4 text-center text-sm text-gray-600">
                        Don't have an account?{' '}
                        <a href="/signup" className="text-primary-600 hover:underline">
                            Sign up
                        </a>
                    </p>
                </div>
            </div>
        </Layout>
    );
};
