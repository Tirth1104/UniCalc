import React, { useState } from 'react';
import CryptoJS from 'crypto-js';
import bcrypt from 'bcryptjs';
import { Lock, Unlock, Key, Shield, Hash, FileKey, Copy, Check } from 'lucide-react';
import useCalculatorStore from '../store/useCalculatorStore';

const EncryptionCalculator = () => {
    const [algorithm, setAlgorithm] = useState('AES');
    const [mode, setMode] = useState('encrypt'); // encrypt, decrypt, hash
    const [input, setInput] = useState('');
    const [key, setKey] = useState('');
    const [output, setOutput] = useState('');
    const [copied, setCopied] = useState(false);

    const algorithms = {
        'AES': { type: 'symmetric', name: 'AES-256' },
        'Not Supported Yet': { type: 'placeholder', name: 'RSA-4096 (Coming Soon)' },
        'MD5': { type: 'hash', name: 'MD5' },
        'SHA-1': { type: 'hash', name: 'SHA-1' },
        'SHA-256': { type: 'hash', name: 'SHA-256' },
        'SHA-512': { type: 'hash', name: 'SHA-512' },
        'SHA-3': { type: 'hash', name: 'SHA-3' },
        'Bcrypt': { type: 'hash', name: 'Bcrypt' },
        // 'Argon2': { type: 'hash', name: 'Argon2 (WASM required)' },
    };

    const handleCalculate = () => {
        let result = '';
        try {
            switch (algorithm) {
                case 'AES':
                    if (mode === 'encrypt') {
                        result = CryptoJS.AES.encrypt(input, key).toString();
                    } else {
                        const bytes = CryptoJS.AES.decrypt(input, key);
                        result = bytes.toString(CryptoJS.enc.Utf8);
                        if (!result) result = 'Error: Invalid Key or Corrupted Data';
                    }
                    break;
                case 'MD5':
                    result = CryptoJS.MD5(input).toString();
                    break;
                case 'SHA-1':
                    result = CryptoJS.SHA1(input).toString();
                    break;
                case 'SHA-256':
                    result = CryptoJS.SHA256(input).toString();
                    break;
                case 'SHA-512':
                    result = CryptoJS.SHA512(input).toString();
                    break;
                case 'SHA-3':
                    result = CryptoJS.SHA3(input).toString();
                    break;
                case 'Bcrypt':
                    // Bcrypt is async usually, but we can do sync for small cost or handle promise
                    if (mode === 'hash') { // Bcrypt is one-way
                        const salt = bcrypt.genSaltSync(10);
                        result = bcrypt.hashSync(input, salt);
                    } else {
                        result = "Bcrypt is a one-way hash. Cannot decrypt.";
                    }
                    break;
                default:
                    result = "Algorithm not implemented yet.";
            }

            setOutput(result);

            if (result && !result.startsWith('Error')) {
                useCalculatorStore.getState().addToHistory({
                    expression: `${mode.toUpperCase()} (${algorithm}): ${input.substring(0, 20)}${input.length > 20 ? '...' : ''}`,
                    result: result
                });
            }
        } catch (err) {
            setOutput('Error: ' + err.message);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50">
                <div className="flex items-center gap-3 mb-8">
                    <Shield className="text-blue-500" size={32} />
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Encryption & Hashing</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    {/* Algorithm Selection */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Algorithm</label>
                        <select
                            value={algorithm}
                            onChange={(e) => {
                                setAlgorithm(e.target.value);
                                // Default mode switch based on type
                                if (algorithms[e.target.value].type === 'hash') {
                                    setMode('hash');
                                } else if (algorithms[e.target.value].type === 'symmetric') {
                                    setMode('encrypt');
                                }
                            }}
                            className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-gray-700 dark:text-gray-200"
                        >
                            {Object.entries(algorithms).map(([key, val]) => (
                                <option key={key} value={key}>{val.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Mode Selection */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Operation</label>
                        <div className="flex bg-gray-50 dark:bg-gray-900 p-1 rounded-xl border border-gray-200 dark:border-gray-700">
                            {algorithms[algorithm].type === 'hash' ? (
                                <button className="flex-1 py-2 px-4 rounded-lg bg-blue-500 text-white font-medium shadow-sm flex justify-center items-center gap-2">
                                    <Hash size={16} /> Hash
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={() => setMode('encrypt')}
                                        className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all flex justify-center items-center gap-2 ${mode === 'encrypt' ? 'bg-blue-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                                    >
                                        <Lock size={16} /> Encrypt
                                    </button>
                                    <button
                                        onClick={() => setMode('decrypt')}
                                        className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all flex justify-center items-center gap-2 ${mode === 'decrypt' ? 'bg-green-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                                    >
                                        <Unlock size={16} /> Decrypt
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Inputs */}
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            {mode === 'decrypt' ? 'Ciphertext' : 'Input Text'}
                        </label>
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={mode === 'decrypt' ? 'Enter text to decrypt...' : 'Enter text to encrypt/hash...'}
                            className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-gray-700 dark:text-gray-200 h-32 resize-none custom-scrollbar font-mono text-sm"
                        />
                    </div>

                    {algorithms[algorithm].type === 'symmetric' && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                            <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Secret Key</label>
                            <div className="relative">
                                <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    value={key}
                                    onChange={(e) => setKey(e.target.value)}
                                    placeholder="Enter your secret key"
                                    className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-gray-700 dark:text-gray-200 font-mono"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Button */}
                <button
                    onClick={handleCalculate}
                    className="w-full mt-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.99] flex justify-center items-center gap-2"
                >
                    {mode === 'encrypt' && <Lock size={20} />}
                    {mode === 'decrypt' && <Unlock size={20} />}
                    {mode === 'hash' && <Hash size={20} />}
                    {mode === 'encrypt' ? 'Encrypt Message' : mode === 'decrypt' ? 'Decrypt Message' : 'Generate Hash'}
                </button>

                {/* Output */}
                {output && (
                    <div className="mt-8 space-y-2 animate-in fade-in slide-in-from-bottom-4">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Output Result</label>
                        <div className="relative group">
                            <div className="w-full p-4 bg-gray-100 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-gray-200 font-mono break-all text-sm leading-relaxed">
                                {output}
                            </div>
                            <button
                                onClick={copyToClipboard}
                                className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-800 text-gray-500 hover:text-blue-500 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors opacity-0 group-hover:opacity-100"
                                title="Copy to clipboard"
                            >
                                {copied ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EncryptionCalculator;
