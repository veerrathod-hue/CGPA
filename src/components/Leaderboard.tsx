import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Medal, Crown, TrendingUp, TrendingDown, Minus, User } from 'lucide-react';

export interface LeaderboardEntry {
    id: string;
    rank?: number;
    name: string;
    avatarUrl?: string;
    score: number;
    trend?: 'up' | 'down' | 'same';
}

interface LeaderboardProps {
    data: LeaderboardEntry[];
    currentUserId?: string;
    className?: string;
}

const RankIcon = ({ rank }: { rank: number }) => {
    switch (rank) {
        case 1:
            return <Crown className="w-6 h-6 text-yellow-500 fill-yellow-500/20" />;
        case 2:
            return <Trophy className="w-5 h-5 text-slate-400 fill-slate-400/20" />;
        case 3:
            return <Medal className="w-5 h-5 text-amber-600 fill-amber-600/20" />;
        default:
            return <span className="text-navy/40 font-serif text-lg">{rank}</span>;
    }
};

const TrendIcon = ({ trend }: { trend?: 'up' | 'down' | 'same' }) => {
    switch (trend) {
        case 'up':
            return <TrendingUp className="w-4 h-4 text-emerald-500" />;
        case 'down':
            return <TrendingDown className="w-4 h-4 text-rose-500" />;
        case 'same':
        default:
            return <Minus className="w-4 h-4 text-navy/20" />;
    }
};

const Leaderboard: React.FC<LeaderboardProps> = ({ data, currentUserId, className = '' }) => {
    const sortedData = useMemo(() => {
        const sorted = [...data].sort((a, b) => b.score - a.score);
        return sorted.map((item, index) => ({
            ...item,
            rank: item.rank || index + 1
        }));
    }, [data]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.04,
                delayChildren: 0.1
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { type: 'spring' as const, stiffness: 100, damping: 15 }
        },
    };

    if (sortedData.length === 0) {
        return (
            <div className={`backsoft-card flex flex-col items-center justify-center py-24 text-center bg-white/50 backdrop-blur-sm border-dashed border-2 border-navy/10 ${className}`}>
                <div className="w-16 h-16 rounded-full bg-navy/5 flex items-center justify-center mb-6">
                    <User className="w-8 h-8 text-navy/20" />
                </div>
                <h3 className="text-3xl italic font-serif mb-2">The arena is empty</h3>
                <p className="text-navy/40 text-base max-w-xs">Be the visionary who sets the first benchmark on this board.</p>
            </div>
        );
    }

    return (
        <div className={`flex flex-col w-full ${className}`}>
            <div className="overflow-hidden backsoft-card !p-0 border border-navy/5 shadow-xl bg-white/80 backdrop-blur-md relative">
                {/* Header */}
                <div className="grid grid-cols-[70px_1fr_100px_60px] md:grid-cols-[100px_1fr_140px_100px] px-8 py-5 border-b border-navy/5 bg-navy/[0.03] sticky top-0 z-20 backdrop-blur-xl">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">Rank</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">Competitor</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40 text-right">Performance</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40 text-right">Trend</span>
                </div>

                {/* List Container */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="divide-y divide-navy/[0.03]"
                >
                    <AnimatePresence mode="popLayout">
                        {sortedData.map((item) => {
                            const isCurrentUser = item.id === currentUserId;
                            const isTop3 = (item.rank || 0) <= 3;

                            return (
                                <motion.div
                                    key={item.id}
                                    layout
                                    variants={itemVariants}
                                    className={`grid grid-cols-[70px_1fr_100px_60px] md:grid-cols-[100px_1fr_140px_100px] px-8 py-6 items-center transition-all duration-500 hover:bg-navy/[0.015] group relative
                                        ${isCurrentUser ? 'bg-navy/[0.04] ring-1 ring-inset ring-navy/10 z-10' : ''}
                                    `}
                                >
                                    {isTop3 && (
                                        <div className={`absolute inset-0 opacity-[0.04] pointer-events-none transition-opacity group-hover:opacity-[0.07]
                                            ${item.rank === 1 ? 'bg-gradient-to-r from-yellow-500 to-transparent' : ''}
                                            ${item.rank === 2 ? 'bg-gradient-to-r from-slate-400 to-transparent' : ''}
                                            ${item.rank === 3 ? 'bg-gradient-to-r from-amber-600 to-transparent' : ''}
                                        `} />
                                    )}

                                    <div className="flex items-center justify-start relative z-10">
                                        <div className={`transition-transform duration-500 ${isTop3 ? 'group-hover:scale-110' : ''}`}>
                                            <RankIcon rank={item.rank!} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 overflow-hidden relative z-10">
                                        <div className="relative w-11 h-11 rounded-full bg-navy/5 border border-navy/10 flex items-center justify-center overflow-hidden flex-shrink-0 transition-transform group-hover:scale-105">
                                            {item.avatarUrl ? (
                                                <img src={item.avatarUrl} alt={item.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <User className="w-5 h-5 text-navy/20" />
                                            )}
                                            {isCurrentUser && (
                                                <div className="absolute inset-0 border-2 border-navy/20 rounded-full animate-pulse" />
                                            )}
                                        </div>
                                        <div className="flex flex-col truncate">
                                            <div className="flex items-center gap-2">
                                                <span className={`text-base font-semibold tracking-tight truncate ${isCurrentUser ? 'text-navy' : 'text-navy/80'}`}>
                                                    {item.name}
                                                </span>
                                                {isCurrentUser && (
                                                    <span className="flex-shrink-0 text-[8px] bg-navy text-white px-2 py-0.5 rounded-full uppercase font-black tracking-tighter">
                                                        Identity Verified
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1 h-1 rounded-full bg-navy/20" />
                                                <span className="text-[10px] text-navy/40 font-bold uppercase tracking-wider">Engineering Cohort</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-right relative z-10 pr-2">
                                        <div className="flex flex-col items-end">
                                            <span className={`font-serif text-2xl leading-none ${isTop3 ? 'text-navy font-bold italic' : 'text-navy/70'}`}>
                                                {item.score.toFixed(2)}
                                            </span>
                                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-navy/30 mt-1">SGPA Scale</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-end relative z-10">
                                        <div className="p-2 rounded-lg bg-navy/[0.02] border border-navy/[0.05]">
                                            <TrendIcon trend={item.trend} />
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Cinematic Footer Metadata */}
            <div className="mt-8 px-6 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-navy/5 pt-8">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-8">
                    <div className="flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-navy/50">Live Sync Active</span>
                    </div>
                    <div className="h-4 w-px bg-navy/10 hidden md:block" />
                    <div className="flex items-center gap-2.5 text-navy/30">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Global Cohort Avg: 8.42</span>
                    </div>
                    <div className="h-4 w-px bg-navy/10 hidden md:block" />
                    <div className="flex items-center gap-2.5 text-navy/30">
                        <User className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold uppercase tracking-widest leading-none">{data.length} Active Records</span>
                    </div>
                </div>
                <div className="text-[9px] font-black uppercase tracking-[0.3em] text-navy/20 text-center md:text-right bg-navy/[0.02] px-4 py-2 rounded-full border border-navy/[0.05]">
                    Verified Somaiya Academic Framework ΓÇó Updated Just Now
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
