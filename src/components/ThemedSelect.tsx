import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ThemedSelectProps {
    value: number;
    options: { label: string; value: number }[];
    onChange: (val: number) => void;
}

const SelectedIcon = () => (
    <div className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
);

const ThemedSelect: React.FC<ThemedSelectProps> = ({ value, options, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedLabel = options.find(o => o.value === value)?.label || '';

    return (
        <div className="relative w-56 font-sans">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full group relative overflow-hidden bg-gradient-to-br from-white via-white to-navy/5 border-2 ${isOpen ? 'border-navy shadow-xl scale-[1.02]' : 'border-navy/10 shadow-sm'} rounded-2xl px-6 py-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-navy transition-all duration-300 hover:border-navy/30 hover:shadow-md hover:-translate-y-0.5 active:scale-95`}
            >
                {/* Animated Gradient Accent */}
                <div className="absolute inset-0 bg-gradient-to-r from-soft-pink/20 via-transparent to-soft-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <span className="relative z-10">{selectedLabel}</span>
                <motion.div
                    className="relative z-10 flex items-center gap-2"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                >
                    <ChevronDown className="w-4 h-4 text-navy/40 group-hover:text-navy transition-colors" />
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-full left-0 right-0 mt-3 bg-white/90 backdrop-blur-xl border border-navy/5 rounded-[2rem] shadow-[0_20px_50px_rgba(24,30,50,0.15)] overflow-hidden z-[60] py-3 p-1"
                    >
                        <div className="flex flex-col">
                            {options.map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={() => {
                                        onChange(opt.value);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-left px-6 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.1em] transition-all flex items-center justify-between ${value === opt.value
                                        ? 'bg-navy text-white shadow-lg'
                                        : 'text-navy/60 hover:bg-gradient-to-r hover:from-soft-pink/10 hover:to-soft-blue/10 hover:text-navy hover:translate-x-1'
                                        }`}
                                >
                                    {opt.label}
                                    {value === opt.value && <SelectedIcon />}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};


export default ThemedSelect;
