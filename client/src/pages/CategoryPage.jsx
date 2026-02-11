import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    Heart, DollarSign, Briefcase, FlaskConical, Atom, Brain, Network,
    Hammer, GraduationCap, Clock, Gamepad2, Sigma, ArrowRight,
    Zap, Percent, Maximize, Box, Home, Thermometer, Lock, FileCheck, Activity, Search,
    ChartColumn, SquareFunction, TrendingUp, RefreshCw, Shield, Wifi, Calendar, Cpu, Grid,
    ArrowRightLeft, Binary, PencilRuler,
    Scale, Gauge, Crosshair, Skull, BrainCircuit, Coins, TestTube, Wind, Droplets,
    Spline, Waves, GitGraph,
    PieChart, ArrowUpCircle, Download,
    Rocket, Globe // New imports
} from 'lucide-react';
import { staticCalculators } from '../data/staticCalculators';

const getIcon = (id) => {
    switch (id) {
        // Math & Logic
        case 'math-percentage': return <Percent size={32} />;
        case 'math-area': return <Maximize size={32} />;
        case 'math-volume': return <Box size={32} />;
        case 'algebra-quadratic': return <SquareFunction size={32} />;
        case 'stats-basic': return <ChartColumn size={32} />;
        case 'math-root': return <Search size={32} />; // Root Finding
        case 'math-interpolation': return <Spline size={32} />;
        case 'math-fourier': return <Waves size={32} />;
        case 'math-laplace': return <SquareFunction size={32} />; // Reuse SquareFunction
        case 'math-ode': return <GitGraph size={32} />;

        // Finance
        case 'finance-mortgage': return <Home size={32} />;
        case 'finance-salary': return <DollarSign size={32} />;
        case 'finance-investment': return <TrendingUp size={32} />;
        case 'business-breakeven': return <Coins size={32} />;
        case 'business-margin': return <PieChart size={32} />;
        case 'business-roi': return <ArrowUpCircle size={32} />;

        // Science
        case 'physics-force': return <Scale size={32} />;
        case 'physics-kinetic': return <Gauge size={32} />;
        case 'physics-ohms': return <Zap size={32} />;
        case 'physics-projectile': return <Rocket size={32} />;
        case 'physics-gravity': return <Globe size={32} />;
        case 'physics-work': return <Hammer size={32} />;
        case 'chemistry-ph': return <Droplets size={32} />;
        case 'chemistry-gas': return <Wind size={32} />;
        case 'chemistry-molarity': return <TestTube size={32} />;

        // Tech & Gaming
        case 'gaming-dps': return <Crosshair size={32} />;
        case 'gaming-kd': return <Skull size={32} />;
        case 'ai-confusion': return <BrainCircuit size={32} />;
        case 'network-subnet': return <Network size={32} />;
        case 'network-bandwidth': return <Download size={32} />; // Use Download icon
        case 'engineering-voltagedrop': return <Zap size={32} />;

        // Life & Academic
        case 'time-age': return <Clock size={32} />;
        case 'converters-temperature': return <Thermometer size={32} />;
        case 'lifestyle-password': return <Lock size={32} />;
        case 'education-gpa': return <GraduationCap size={32} />;
        case 'education-grade': return <FileCheck size={32} />;
        case 'academic-cgpa': return <GraduationCap size={32} />;

        // Default
        default: return <Zap size={32} />;
    }
};

const getColor = (id) => {
    switch (id) {
        // Math
        case 'math-percentage': return 'from-blue-500 to-cyan-500';
        case 'math-area': return 'from-green-500 to-emerald-500';
        case 'math-volume': return 'from-teal-500 to-green-500';
        case 'algebra-quadratic': return 'from-purple-500 to-pink-500';
        case 'stats-basic': return 'from-red-500 to-orange-500';
        case 'math-root': return 'from-fuchsia-600 to-pink-600';
        case 'math-interpolation': return 'from-indigo-500 to-cyan-500';
        case 'math-fourier': return 'from-violet-600 to-indigo-600';
        case 'math-laplace': return 'from-emerald-500 to-teal-600';
        case 'math-ode': return 'from-rose-500 to-orange-500';

        // Finance
        case 'finance-mortgage': return 'from-yellow-500 to-orange-600';
        case 'finance-salary': return 'from-green-400 to-emerald-600';
        case 'finance-investment': return 'from-indigo-400 to-blue-600';
        case 'business-breakeven': return 'from-amber-400 to-orange-500';
        case 'business-margin': return 'from-emerald-400 to-green-600';
        case 'business-roi': return 'from-blue-500 to-emerald-500';

        // Science
        case 'physics-force': return 'from-orange-500 to-red-500';
        case 'physics-kinetic': return 'from-blue-500 to-indigo-600';
        case 'physics-ohms': return 'from-yellow-400 to-amber-500';
        case 'physics-projectile': return 'from-red-500 to-orange-600';
        case 'physics-gravity': return 'from-indigo-600 to-slate-800';
        case 'physics-work': return 'from-amber-600 to-yellow-600';
        case 'chemistry-ph': return 'from-cyan-400 to-blue-500';
        case 'chemistry-gas': return 'from-sky-300 to-cyan-500';
        case 'chemistry-molarity': return 'from-teal-400 to-emerald-600';

        // Tech & Gaming
        case 'gaming-dps': return 'from-red-500 to-rose-600';
        case 'gaming-kd': return 'from-slate-700 to-gray-900';
        case 'ai-confusion': return 'from-violet-500 to-fuchsia-600';
        case 'network-subnet': return 'from-cyan-500 to-blue-600';
        case 'network-subnet': return 'from-cyan-500 to-blue-600';
        case 'network-bandwidth': return 'from-sky-400 to-blue-500';
        case 'engineering-voltagedrop': return 'from-orange-500 to-red-600';

        // Life
        case 'time-age': return 'from-pink-500 to-rose-500';
        case 'converters-temperature': return 'from-orange-400 to-red-500';
        case 'lifestyle-password': return 'from-slate-600 to-slate-800';
        case 'education-gpa': return 'from-emerald-500 to-lime-500';
        case 'education-grade': return 'from-yellow-400 to-green-500';
        case 'academic-cgpa': return 'from-green-500 to-teal-500';

        default: return 'from-indigo-500 to-purple-500';
    }
};

// ... categories array ...
const categories = [
    { id: 'Health', name: 'Health & Fitness', icon: <Heart size={32} />, color: 'from-pink-500 to-rose-600', desc: 'BMI, BMR, fat percentage' },
    { id: 'Finance', name: 'Personal Finance', icon: <DollarSign size={32} />, color: 'from-green-500 to-emerald-600', desc: 'Tax, salary, budget' },
    { id: 'Business', name: 'Business & Economics', icon: <Briefcase size={32} />, color: 'from-blue-500 to-indigo-600', desc: 'ROI, margin, break-even' },
    { id: 'Chemistry', name: 'Chemistry', icon: <FlaskConical size={32} />, color: 'from-teal-400 to-cyan-500', desc: 'pH, stoichiometry, moles' },
    { id: 'Physics', name: 'Physics', icon: <Atom size={32} />, color: 'from-violet-500 to-purple-600', desc: 'Force, motion, energy' },
    { id: 'AI', name: 'AI / Data Science', icon: <Brain size={32} />, color: 'from-fuchsia-500 to-pink-500', desc: 'Regression, entropy' },
    { id: 'Network', name: 'Networking', icon: <Network size={32} />, color: 'from-cyan-500 to-blue-600', desc: 'Subnet, bandwidth' },
    { id: 'Engineering', name: 'Engineering', icon: <Hammer size={32} />, color: 'from-orange-500 to-red-600', desc: 'Torque, load, stress' },
    { id: 'Academic', name: 'Academic', icon: <GraduationCap size={32} />, color: 'from-yellow-400 to-orange-500', desc: 'GPA, score predictor' },
    { id: 'Productivity', name: 'Productivity', icon: <Clock size={32} />, color: 'from-lime-500 to-green-600', desc: 'Pomodoro, time tracking' },
    { id: 'Gaming', name: 'Gaming', icon: <Gamepad2 size={32} />, color: 'from-indigo-400 to-violet-500', desc: 'DPS, XP, loot' },
    { id: 'Math', name: 'Advanced Math', icon: <Sigma size={32} />, color: 'from-slate-600 to-slate-800', desc: 'Numerical methods, roots' },
];

const CategoryPage = () => {
    const [calculators, setCalculators] = useState(staticCalculators);
    const [selectedCategory, setSelectedCategory] = useState(null);

    useEffect(() => {
        const fetchCalculators = async () => {
            try {
                const response = await fetch('/api/calc/list');
                if (response.ok) {
                    const data = await response.json();
                    // We need to ensure dynamic calculators have the same structure
                    // We might need to map them to categories if they don't have it
                    // But the plugins SHOULD have 'category'.
                    setCalculators(prev => {
                        // Merge prev (static) with data (dynamic), avoiding duplicates if needed
                        // For now, just append dynamic ones
                        const dynamicCalcs = data.map(calc => ({
                            ...calc,
                            icon: getIcon(calc.id),
                            color: getColor(calc.id)
                        }));
                        return [...staticCalculators, ...dynamicCalcs];
                    });
                }
            } catch (error) {
                console.error("Failed to fetch calculators", error);
            }
        };
        fetchCalculators();
    }, []);

    const filteredCalculators = selectedCategory
        ? calculators.filter(c => c.category && c.category.toLowerCase().includes(selectedCategory.toLowerCase()))
        : [];

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                Browse by Category
            </h1>

            {!selectedCategory ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className="cursor-pointer group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${cat.color}`} />
                            <div className="p-6">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    {cat.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{cat.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{cat.desc}</p>
                                <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
                                    Explore <ArrowRight size={16} className="ml-1" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div>
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className="mb-8 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg flex items-center transition-colors text-gray-700 dark:text-gray-200"
                    >
                        &larr; Back to Categories
                    </button>

                    <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
                        {categories.find(c => c.id === selectedCategory)?.icon}
                        <span className="ml-3">{categories.find(c => c.id === selectedCategory)?.name}</span>
                    </h2>

                    {filteredCalculators.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredCalculators.map(calc => (
                                <Link
                                    key={calc.id} // Or calc.name if id isn't unique enough, but id should be.
                                    to={calc.path || `/calc/${calc.id}`}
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
                    ) : (
                        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                            <p className="text-gray-500 dark:text-gray-400">
                                No calculators in this category yet. We are adding them soon!
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CategoryPage;
