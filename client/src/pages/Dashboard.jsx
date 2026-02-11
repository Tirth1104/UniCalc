import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Zap, // New icon for dynamic
    Percent,
    Maximize,
    Box,
    Home,
    Clock,
    Thermometer,
    Lock,
    GraduationCap,
    FileCheck,
    Network,
    Activity,
    Search
} from 'lucide-react';
import { staticCalculators } from '../data/staticCalculators';

const getIcon = (id) => {
    switch (id) {
        case 'math-percentage': return <Percent size={32} />;
        case 'math-area': return <Maximize size={32} />;
        case 'math-volume': return <Box size={32} />;
        case 'algebra-quadratic': return <Zap size={32} />;
        case 'stats-basic': return <Zap size={32} />;
        case 'finance-mortgage': return <Home size={32} />;
        case 'time-age': return <Clock size={32} />;
        case 'converters-temperature': return <Thermometer size={32} />;
        case 'lifestyle-password': return <Lock size={32} />;
        case 'education-gpa': return <GraduationCap size={32} />;
        case 'education-grade': return <FileCheck size={32} />;
        case 'network-subnet': return <Network size={32} />;
        case 'network-bandwidth': return <Activity size={32} />;
        case 'engineering-voltagedrop': return <Zap size={32} />;
        default: return <Zap size={32} />;
    }
};

const getColor = (id) => {
    switch (id) {
        case 'math-percentage': return 'from-blue-500 to-cyan-500';
        case 'math-area': return 'from-green-500 to-emerald-500';
        case 'math-volume': return 'from-teal-500 to-green-500';
        case 'algebra-quadratic': return 'from-purple-500 to-pink-500';
        case 'stats-basic': return 'from-red-500 to-orange-500';
        case 'finance-mortgage': return 'from-yellow-500 to-orange-600';
        case 'time-age': return 'from-pink-500 to-rose-500';
        case 'converters-temperature': return 'from-orange-400 to-red-500';
        case 'lifestyle-password': return 'from-slate-600 to-slate-800';
        case 'education-gpa': return 'from-emerald-500 to-lime-500';
        case 'education-grade': return 'from-yellow-400 to-green-500';
        case 'network-subnet': return 'from-cyan-500 to-blue-600';
        case 'network-bandwidth': return 'from-blue-400 to-indigo-500';
        case 'engineering-voltagedrop': return 'from-orange-500 to-red-600';
        default: return 'from-indigo-500 to-purple-500';
    }
};

const Dashboard = () => {
    const [calculators, setCalculators] = useState(staticCalculators);

    useEffect(() => {
        const fetchCalculators = async () => {
            try {
                const response = await fetch('/api/calc/list');
                if (response.ok) {
                    const data = await response.json();
                    const dynamicCalcs = data.map(calc => ({
                        name: calc.name,
                        path: `/calc/${calc.id}`,
                        icon: getIcon(calc.id),
                        color: getColor(calc.id),
                        description: calc.description
                    }));

                    // Avoid duplicates if any overlap
                    const existingPaths = new Set(staticCalculators.map(c => c.path));
                    const newCalcs = dynamicCalcs.filter(c => !existingPaths.has(c.path));

                    setCalculators([...staticCalculators, ...newCalcs]);
                }
            } catch (error) {
                console.error("Failed to fetch dynamic calculators", error);
            }
        };

        fetchCalculators();
    }, []);

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                    Universal Calculator Hub
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
                    All your calculation needs in one powerful, modular platform.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {calculators.map((calc) => (
                    <Link
                        key={calc.name}
                        to={calc.path}
                        className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20 dark:border-gray-700"
                    >
                        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${calc.color}`} />
                        <div className="p-6 flex flex-col items-center text-center z-10 relative">
                            <div className={`p-4 rounded-2xl bg-gradient-to-br ${calc.color} text-white mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                {calc.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{calc.name}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                                {calc.description}
                            </p>
                        </div>
                        {/* Hover Effect Background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${calc.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
