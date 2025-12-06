import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumbs: React.FC = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <nav className="flex items-center text-sm text-gray-500 mb-6 animate-fade-in-down">
            <Link
                to="/"
                className="flex items-center hover:text-primary-600 transition-colors"
            >
                <Home className="w-4 h-4 mr-1" />
                Home
            </Link>
            {pathnames.map((value, index) => {
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                const isLast = index === pathnames.length - 1;

                return (
                    <React.Fragment key={to}>
                        <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
                        {isLast ? (
                            <span className="font-medium text-gray-900 capitalize">
                                {value.replace('-', ' ')}
                            </span>
                        ) : (
                            <Link
                                to={to}
                                className="hover:text-primary-600 transition-colors capitalize"
                            >
                                {value.replace('-', ' ')}
                            </Link>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};
