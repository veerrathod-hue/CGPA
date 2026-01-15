import React from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';

interface SemesterSelectorProps {
    activeSemester: number;
    onSemesterChange: (sem: number) => void;
    onReset: () => void;
}

const SemesterSelector: React.FC<SemesterSelectorProps> = ({ activeSemester, onSemesterChange, onReset }) => {
    return (
        <div className="flex items-center gap-4">
            {/* Semester Dropdown */}
            <div className="relative group">
                <select
                    value={activeSemester}
                    onChange={(e) => onSemesterChange(parseInt(e.target.value))}
                    className="appearance-none bg-white border-2 border-navy/5 rounded-2xl px-8 py-4 text-xs font-bold uppercase tracking-widest text-navy focus:outline-none focus:border-navy cursor-pointer pr-12 transition-all hover:bg-navy/5 shadow-sm"
                >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                        <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy pointer-events-none" />
            </div>

            {/* Reset Button */}
            <button
                onClick={onReset}
                className="p-4 rounded-2xl bg-soft-pink/20 text-red-500 hover:bg-soft-pink transition-all border border-soft-pink/40 shadow-sm"
                title="Reset All Semester Marks"
            >
                <RotateCcw className="w-5 h-5" />
            </button>
        </div>
    );
};

export default SemesterSelector;
