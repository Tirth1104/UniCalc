import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import useThemeStore from '../store/useThemeStore';
import {
    LayoutDashboard,
    LayoutGrid,
    History,
    Settings,
    Moon,
    Sun,
    Menu
} from 'lucide-react';

import GlobalSearch from './GlobalSearch';

const Layout = () => {
    const { theme, toggleTheme } = useThemeStore();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Dasboard', icon: <LayoutDashboard size={20} /> },
        { path: '/categories', label: 'Categories', icon: <LayoutGrid size={20} /> },
        // { path: '/history', label: 'History', icon: <History size={20} /> },
        // { path: '/settings', label: 'Settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className={`flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans`}>
            {/* Sidebar */}
            <aside
                className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white dark:bg-gray-800 shadow-lg transition-all duration-300 flex flex-col z-20 relative`}
            >
                <div className="p-4 flex items-center justify-between border-b dark:border-gray-700 mb-2">
                    {isSidebarOpen && <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">UniCalc</h1>}
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                        <Menu size={20} />
                    </button>
                </div>

                {isSidebarOpen && <GlobalSearch />}

                <nav className="flex-1 p-4 space-y-2 pt-0 w-full overflow-y-auto overflow-x-hidden">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path
                                ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                        >
                            {item.icon}
                            {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t dark:border-gray-700">
                    <button
                        onClick={toggleTheme}
                        className="w-full flex items-center justify-center p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        {isSidebarOpen && <span className="ml-3 font-medium">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-4 md:p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
