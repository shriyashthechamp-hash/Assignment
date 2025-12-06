import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { UserRole } from '../../types';
import { Shield, Store, User, LogOut, Menu, X, ChevronDown } from 'lucide-react';

export const Navbar: React.FC = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const getNavLinks = () => {
        if (!user) return [];

        switch (user.role) {
            case UserRole.ADMIN:
                return [
                    { to: '/admin/dashboard', label: 'Dashboard', icon: Shield },
                    { to: '/admin/users', label: 'Users', icon: User },
                    { to: '/admin/stores', label: 'Stores', icon: Store },
                ];
            case UserRole.STORE_OWNER:
                return [{ to: '/owner/dashboard', label: 'Dashboard', icon: Store }];
            case UserRole.NORMAL_USER:
                return [{ to: '/user/stores', label: 'Browse Stores', icon: Store }];
            default:
                return [];
        }
    };

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-lg bg-opacity-80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:bg-indigo-700 transition-colors">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                                StoreRating
                            </span>
                        </Link>

                        {isAuthenticated && (
                            <div className="hidden md:ml-10 md:flex md:space-x-1">
                                {getNavLinks().map((link) => {
                                    const Icon = link.icon;
                                    return (
                                        <Link
                                            key={link.to}
                                            to={link.to}
                                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(link.to)
                                                    ? 'bg-indigo-50 text-indigo-700'
                                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                                }`}
                                        >
                                            <Icon className={`w-4 h-4 mr-2 ${isActive(link.to) ? 'text-indigo-600' : 'text-gray-400'}`} />
                                            {link.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <div className="relative ml-3">
                                <div className="flex items-center space-x-4">
                                    <div className="hidden md:flex flex-col items-end">
                                        <span className="text-sm font-semibold text-gray-900">
                                            {user?.name}
                                        </span>
                                        <div className="flex items-center">
                                            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                {user?.role.replace('_', ' ')}
                                            </span>
                                            {user?.role === UserRole.ADMIN && (
                                                <Shield className="w-3 h-3 ml-1 text-indigo-500" />
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center max-w-xs bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 p-1 border border-gray-200 hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                            {user?.name.charAt(0)}
                                        </div>
                                        <ChevronDown className="w-4 h-4 ml-1 text-gray-400" />
                                    </button>
                                </div>

                                {isProfileOpen && (
                                    <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none animate-fade-in-down">
                                        <div className="px-4 py-2 border-b border-gray-100 md:hidden">
                                            <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                                        </div>
                                        <Link
                                            to="/update-password"
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                            onClick={() => setIsProfileOpen(false)}
                                        >
                                            Update Password
                                        </Link>
                                        <button
                                            onClick={() => {
                                                setIsProfileOpen(false);
                                                handleLogout();
                                            }}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center"
                                        >
                                            <LogOut className="w-4 h-4 mr-2" />
                                            Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
                                    Log in
                                </Link>
                                <Link
                                    to="/signup"
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm transition-all hover:shadow-md"
                                >
                                    Sign up
                                </Link>
                            </div>
                        )}

                        <div className="flex items-center md:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                            >
                                {isMobileMenuOpen ? (
                                    <X className="block h-6 w-6" />
                                ) : (
                                    <Menu className="block h-6 w-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isMobileMenuOpen && isAuthenticated && (
                <div className="md:hidden border-t border-gray-100">
                    <div className="pt-2 pb-3 space-y-1 px-2">
                        {getNavLinks().map((link) => {
                            const Icon = link.icon;
                            return (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`flex items-center px-3 py-2 rounded-md text-base font-medium ${isActive(link.to)
                                            ? 'bg-indigo-50 text-indigo-700'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <Icon className="w-5 h-5 mr-3" />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
};
