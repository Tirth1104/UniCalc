import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { RefreshCw, ArrowRight, ChevronDown, Check, Search } from 'lucide-react';
import { currencyData } from './currencies';
import useCalculatorStore from '../store/useCalculatorStore';

const CustomSelect = ({ value, onChange, options, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredOptions = options.filter(opt =>
        opt.code.toLowerCase().includes(search.toLowerCase()) ||
        opt.name.toLowerCase().includes(search.toLowerCase()) ||
        opt.country.toLowerCase().includes(search.toLowerCase())
    );

    const selectedOption = currencyData[value] || { name: value, country: 'Unknown', code: value.slice(0, 2) };
    const flagUrl = `https://flagcdn.com/w40/${selectedOption.code.toLowerCase()}.png`;

    return (
        <div className="relative w-full" ref={dropdownRef}>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">{label}</label>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 text-left transition-all hover:border-blue-400 dark:hover:border-blue-500 focus:ring-2 focus:ring-blue-500"
            >
                <div className="flex items-center gap-3 overflow-hidden">
                    <img
                        src={flagUrl}
                        alt={selectedOption.country}
                        className="w-8 h-5 rounded shadow-sm object-cover shrink-0"
                        onError={(e) => e.target.style.display = 'none'}
                    />
                    <div className="flex flex-col truncate">
                        <span className="font-bold text-gray-800 dark:text-white leading-tight">{value}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate">{selectedOption.name}</span>
                    </div>
                </div>
                <ChevronDown size={18} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                    <div className="p-2 border-b border-gray-100 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800">
                        <div className="relative">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search currency or country..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                                autoFocus
                            />
                        </div>
                    </div>

                    <ul className="max-h-60 overflow-y-auto custom-scrollbar p-1">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((opt) => (
                                <li
                                    key={opt.code}
                                    onClick={() => {
                                        onChange(opt.code);
                                        setIsOpen(false);
                                        setSearch('');
                                    }}
                                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${value === opt.code ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                                >
                                    <img
                                        src={`https://flagcdn.com/w40/${opt.countryCode.toLowerCase()}.png`}
                                        loading="lazy"
                                        alt={opt.country}
                                        className="w-8 h-5 rounded shadow-sm object-cover shrink-0"
                                        onError={(e) => e.target.style.opacity = '0.5'}
                                    />
                                    <div className="flex flex-col flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline">
                                            <span className="font-semibold text-gray-800 dark:text-white text-sm">{opt.country}</span>
                                            <span className="text-xs font-mono text-gray-400 ml-2">{opt.code}</span>
                                        </div>
                                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate">{opt.name}</span>
                                    </div>
                                    {value === opt.code && <Check size={16} className="text-blue-600 dark:text-blue-400 shrink-0" />}
                                </li>
                            ))
                        ) : (
                            <li className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">No results found</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};

const CurrencyConverter = () => {
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [rate, setRate] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [availableCurrencies, setAvailableCurrencies] = useState([]);

    // Fetch available currencies and rates
    useEffect(() => {
        const fetchCurrencies = async () => {
            try {
                const response = await axios.get('https://api.exchangerate-api.com/v4/latest/USD');
                const rates = response.data.rates;
                const codes = Object.keys(rates);

                // Merge with our rich data
                const enrichedOptions = codes.map(code => {
                    const info = currencyData[code] || { name: code, country: 'Unknown', code: code.slice(0, 2) };
                    return {
                        code: code,
                        name: info.name,
                        country: info.country,
                        countryCode: info.code // for flag
                    };
                }).sort((a, b) => a.country.localeCompare(b.country));

                setAvailableCurrencies(enrichedOptions);
            } catch (err) {
                console.error("Failed to fetch currencies", err);
                const defaults = ['USD', 'EUR', 'GBP', 'JPY', 'INR'].map(code => ({
                    code,
                    name: currencyData[code]?.name || code,
                    country: currencyData[code]?.country || code,
                    countryCode: currencyData[code]?.code || code.slice(0, 2)
                }));
                setAvailableCurrencies(defaults);
            }
        };
        fetchCurrencies();
    }, []);

    const fetchRate = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
            const rates = response.data.rates;
            setRate(rates[toCurrency]);
        } catch (err) {
            setError('Failed to fetch exchange rate');
            setRate(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (fromCurrency && toCurrency) {
            fetchRate();
        }
    }, [fromCurrency, toCurrency]);

    useEffect(() => {
        if (rate && amount) {
            const result = (amount * rate).toFixed(2);
            useCalculatorStore.getState().addToHistory({
                expression: `${amount} ${fromCurrency} to ${toCurrency}`,
                result: `${result} ${toCurrency}`
            });
        }
    }, [rate, amount, fromCurrency, toCurrency]);

    const convertedAmount = rate ? (amount * rate).toFixed(2) : '---';

    return (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl max-w-lg mx-auto border border-white/20">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center justify-center">
                <RefreshCw className={`mr-2 ${loading ? 'animate-spin' : ''}`} size={24} />
                Currency Converter
            </h2>

            {error && <div className="text-red-500 mb-4 text-center">{error}</div>}

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Amount</label>
                    <input
                        type="number"
                        min="0"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 text-2xl font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <CustomSelect
                        label="From"
                        value={fromCurrency}
                        onChange={setFromCurrency}
                        options={availableCurrencies}
                    />

                    <div className="flex justify-center -my-2 relative z-10">
                        <div className="bg-white dark:bg-gray-700 p-2 rounded-full shadow-md border border-gray-100 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 transition"
                            onClick={() => {
                                const temp = fromCurrency;
                                setFromCurrency(toCurrency);
                                setToCurrency(temp);
                            }}
                        >
                            <ArrowRight size={20} className="text-blue-500 rotate-90 md:rotate-90" />
                        </div>
                    </div>

                    <CustomSelect
                        label="To"
                        value={toCurrency}
                        onChange={setToCurrency}
                        options={availableCurrencies}
                    />
                </div>

                <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/30 rounded-2xl border border-blue-100 dark:border-blue-800/50 text-center animate-fade-in">
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                        1 {fromCurrency} = {rate || '...'} {toCurrency}
                    </div>
                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                        {convertedAmount} <span className="text-xl text-blue-400 dark:text-blue-500">{toCurrency}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CurrencyConverter;
