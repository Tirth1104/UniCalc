import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Loader } from 'lucide-react';

const GlobalSearch = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);
    const navigate = useNavigate();

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.trim()) {
                fetchResults();
            } else {
                setResults([]);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [query]);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);

    const fetchResults = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/calc/list');
            if (response.ok) {
                const data = await response.json();
                const filtered = data.filter(calc =>
                    calc.name.toLowerCase().includes(query.toLowerCase()) ||
                    calc.description.toLowerCase().includes(query.toLowerCase())
                );
                setResults(filtered);
                setOpen(true);
            }
        } catch (error) {
            console.error("Search failed", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = (id) => {
        navigate(`/calc/${id}`);
        setQuery('');
        setOpen(false);
    };

    return (
        <div ref={wrapperRef} className="relative w-full px-4 mb-4">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        if (!open && e.target.value) setOpen(true);
                    }}
                    onFocus={() => {
                        if (query && results.length > 0) setOpen(true);
                    }}
                />
                {query && (
                    <button
                        onClick={() => {
                            setQuery('');
                            setResults([]);
                            setOpen(false);
                        }}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                        <X className="h-4 w-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" />
                    </button>
                )}
            </div>

            {/* Results Dropdown */}
            {open && query && (
                <div className="absolute left-4 right-4 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 max-h-64 overflow-y-auto z-50">
                    {loading ? (
                        <div className="p-4 flex justify-center text-gray-500">
                            <Loader className="animate-spin h-5 w-5" />
                        </div>
                    ) : results.length > 0 ? (
                        <div className="py-2">
                            {results.map((calc) => (
                                <button
                                    key={calc.id}
                                    onClick={() => handleSelect(calc.id)}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                >
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{calc.name}</p>
                                    <p className="text-xs text-gray-500 truncate">{calc.description}</p>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
                            No results found.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default GlobalSearch;
