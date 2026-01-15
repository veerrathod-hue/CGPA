import React from 'react';
import type { CourseResult } from '../lib/calculator';
import { calculateSGPA } from '../lib/calculator';
import { motion } from 'framer-motion';

interface ResultsDashboardProps {
    results: CourseResult[];
    hideStats?: boolean;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ results, hideStats = false }) => {
    const sgpa = calculateSGPA(results);
    const totalPassed = results.filter((r) => r.passed).length;
    const isFail = results.some((r) => !r.passed);

    return (
        <div className="space-y-8">
            {/* Main Stats (Optional for v6 Results Page) */}
            {!hideStats && (
                <div className="grid grid-cols-1 gap-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center shadow-xl border border-navy/5 ${isFail ? 'bg-soft-pink text-navy' : 'bg-sage text-navy'}`}
                    >
                        <span className="text-[10px] uppercase font-bold tracking-[0.3em] mb-4 opacity-70">Semester Outcome</span>
                        <div className="text-8xl font-serif font-medium leading-none mb-2">
                            {sgpa.toFixed(2)}
                        </div>
                        <div className="text-sm font-bold uppercase tracking-widest mt-4">
                            {isFail ? 'Fail - Needs Attention' : 'Excellent Performance'}
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-8 rounded-3xl bg-white border border-navy/5 text-center">
                            <span className="text-[10px] uppercase font-bold tracking-widest text-navy/60 mb-2 block">Completion</span>
                            <div className="text-3xl font-serif text-navy">{totalPassed} / {results.length}</div>
                        </div>
                        <div className="p-8 rounded-3xl bg-white border border-navy/5 text-center">
                            <span className="text-[10px] uppercase font-bold tracking-widest text-navy/60 mb-2 block">Category Pass</span>
                            <div className="text-3xl font-serif text-navy">{Math.round((totalPassed / results.length) * 100)}%</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Premium Table-Style Breakdown */}
            <div className="bg-white rounded-[3rem] border border-navy/5 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-navy/5 bg-navy/[0.02] flex justify-between items-center">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-navy/60">Component Analysis</h4>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-sage" />
                            <span className="text-[9px] font-bold uppercase tracking-widest text-navy/50">Pass</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-soft-pink" />
                            <span className="text-[9px] font-bold uppercase tracking-widest text-navy/50">Crit</span>
                        </div>
                    </div>
                </div>
                <div className="divide-y divide-navy/5">
                    {results.map((res) => (
                        <div
                            key={res.course.id}
                            className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:bg-navy/[0.01] transition-all"
                        >
                            <div className="flex items-center gap-6 w-full md:w-auto">
                                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center font-bold text-lg md:text-xl text-navy transition-all group-hover:scale-110 shrink-0 ${res.passed ? 'bg-sage/20' : 'bg-soft-pink/20'}`}>
                                    {res.grade}
                                </div>
                                <div className="space-y-1 min-w-0 flex-1">
                                    <div className="font-serif italic text-lg md:text-xl text-navy truncate">{res.course.name}</div>
                                    <div className="text-[9px] md:text-[10px] font-bold text-navy/60 uppercase tracking-widest truncate">
                                        {res.course.code} • {res.totalMarks} / {res.course.scheme.total} • {res.course.category}
                                    </div>
                                </div>
                            </div>
                            <div className="text-right flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-2 w-full md:w-auto border-t md:border-t-0 border-navy/5 pt-4 md:pt-0">
                                <div className="text-xs md:text-sm font-bold text-navy">GP: {res.gradePoint}</div>
                                {!res.passed && (
                                    <div className="text-[9px] text-red-500 font-bold uppercase tracking-tighter bg-red-50 px-2 py-1 rounded-md">
                                        {res.failReason}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-8 bg-navy/[0.02] border-t border-navy/5 text-center">
                    <p className="text-[10px] font-bold text-navy/40 uppercase tracking-[0.5em]">End of Transcript Preview</p>
                </div>
            </div>
        </div>
    );
};

export default ResultsDashboard;
