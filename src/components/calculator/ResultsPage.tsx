import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowLeft, Printer, Share2, Sparkles, TrendingUp, Target as TargetIcon, CheckCircle, Trophy, Loader2, AlertCircle } from 'lucide-react';
import ResultsDashboard from '../ResultsDashboard';
import ProgressChart from '../ProgressChart';
import MoodIndicator from '../MoodIndicator';
import TargetPlanner from './TargetPlanner';
import Leaderboard from '../Leaderboard';
import { fetchLeaderboard, submitScore, getUserRank } from '../../services/leaderboard';
import type { LeaderboardEntry as ServiceEntry } from '../../services/leaderboard';

interface ResultsPageProps {
    currentResults: any[];
    trendData: { label: string; value: number }[];
    overallCGPA: number;
    targetCGPA: string;
    setTargetCGPA: (val: string) => void;
    targetPlanning: { requiredSGPA: number; isPossible: boolean } | null;
    onBack: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({
    currentResults,
    trendData,
    overallCGPA,
    targetCGPA,
    setTargetCGPA,
    targetPlanning,
    onBack
}) => {
    const [leaderboardData, setLeaderboardData] = useState<ServiceEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [syncError, setSyncError] = useState<string | null>(null);
    const [isJoining, setIsJoining] = useState(false);
    const [userName, setUserName] = useState(localStorage.getItem('hub_user_name') || '');

    const currentUserId = localStorage.getItem('hub_user_id') || 'user-current';

    const syncData = async () => {
        try {
            setIsLoading(true);
            setSyncError(null);

            const storedName = localStorage.getItem('hub_user_name');
            if (!storedName) {
                // Fetch leaderboard anyway to show existing rankings
                const data = await fetchLeaderboard();
                setLeaderboardData(data);
                setIsLoading(false);
                return;
            }

            // Submit current score
            await submitScore(storedName, overallCGPA);

            // Fetch latest rankings
            const data = await fetchLeaderboard();

            // Check if user is in top 50
            const isInTop50 = data.some(entry => entry.id === currentUserId);

            if (!isInTop50) {
                const actualRank = await getUserRank(overallCGPA);
                data.push({
                    id: currentUserId,
                    name: `You (${storedName})`,
                    score: overallCGPA,
                    rank: actualRank,
                    trend: 'same',
                    created_at: new Date().toISOString()
                });
            } else {
                const userIndex = data.findIndex(e => e.id === currentUserId);
                if (userIndex !== -1) {
                    data[userIndex].name = `You (${storedName})`;
                }
            }

            setLeaderboardData(data);
        } catch (err) {
            console.error('Leaderboard sync failed:', err);
            setSyncError('Global leaderboard is currently unavailable.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        syncData();
    }, [overallCGPA, currentUserId]);

    const handleJoin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userName.trim()) return;

        localStorage.setItem('hub_user_name', userName.trim());
        setIsJoining(false);
        await syncData();
    };

    const handlePrint = () => {
        window.print();
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'My Somaiya Hub Academic Report',
                    text: `I just forecasted my degree! My projected CGPA is ${overallCGPA.toFixed(2)}.`,
                    url: window.location.href,
                });
            } catch (err) {
                console.error('Error sharing:', err);
            }
        } else {
            alert('Sharing is not supported on this browser. Copy the URL to share.');
        }
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, scale: 0.98, y: 30 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { type: "spring" as const, stiffness: 80, damping: 20 }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-16 py-10 print:py-0"
        >
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-navy/5 pb-12 print:hidden">
                <div className="space-y-4">
                    <button
                        onClick={onBack}
                        className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-navy/60 hover:text-navy transition-colors"
                    >
                        <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                        Back to Entry
                    </button>
                    <h2 className="text-7xl italic font-serif leading-tight text-navy">Academic Outcome.</h2>
                    <p className="text-navy/80 text-xl font-medium max-w-xl">Your customized performance roadmap and transcript forecast is now verified.</p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={handlePrint}
                        className="btn-outline flex items-center gap-3 py-4 px-8 text-[11px] hover:shadow-xl transition-all"
                    >
                        <Printer className="w-4 h-4" />
                        Export PDF
                    </button>
                    <button
                        onClick={handleShare}
                        className="btn-primary flex items-center gap-3 py-4 px-8 text-[11px] shadow-2xl hover:brightness-110 transition-all"
                    >
                        <Share2 className="w-4 h-4" />
                        Share Flow
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Left Column: Focused on Academic Grade Details */}
                <div className="lg:col-span-7 space-y-12">
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-sage/20 rounded-xl flex items-center justify-center">
                                    <Sparkles className="text-sage w-5 h-5" />
                                </div>
                                <h3 className="text-3xl font-serif italic text-navy">Forecast Transcript</h3>
                            </div>
                            <div className="px-4 py-2 rounded-full bg-navy/5 border border-navy/10 flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-sage" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-navy/60">Verified R-2025</span>
                            </div>
                        </div>
                        <ResultsDashboard results={currentResults} hideStats={true} />
                    </motion.div>

                    <motion.div variants={itemVariants} className="bg-navy rounded-[4rem] p-16 text-white relative overflow-hidden shadow-2xl group">
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/10">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white block">Year 1 Cumulative</span>
                                </div>
                                <div className="flex items-baseline gap-4">
                                    <div className="text-[10rem] font-serif text-sage leading-none tracking-tighter drop-shadow-[0_10px_30px_rgba(197,216,170,0.3)]">{overallCGPA.toFixed(2)}</div>
                                    <div className="text-sm font-bold text-white uppercase tracking-[0.3em]">CGPA</div>
                                </div>
                                <div className="text-white text-base leading-relaxed max-w-xs font-medium italic">
                                    "Your current trajectory places you in the top tier of the KJSSE cohort. Maintain this build for Semester 3."
                                </div>

                            </div>
                            <div className="flex flex-col items-center justify-center space-y-6 pt-10 md:pt-0">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-sage/20 rounded-full blur-[40px] group-hover:bg-sage/40 transition-colors" />
                                    <div className="relative scale-150">
                                        <MoodIndicator cgpa={overallCGPA} />
                                    </div>
                                </div>
                                <div className="text-center pt-10">
                                    <div className="text-[10px] font-bold uppercase tracking-[0.5em] text-white">Emotional Index</div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-sage/5 rounded-full blur-[120px] pointer-events-none" />
                        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-soft-blue/5 rounded-full blur-[120px] pointer-events-none" />
                    </motion.div>
                </div>

                {/* Right Column: Predictive & Trends */}
                <div className="lg:col-span-5 space-y-12">
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-navy/5 rounded-xl flex items-center justify-center">
                                <TrendingUp className="text-navy w-5 h-5" />
                            </div>
                            <h3 className="text-2xl font-serif italic text-navy">Trend Analysis</h3>
                        </div>
                        <ProgressChart data={trendData} />
                    </motion.div>

                    <motion.div variants={itemVariants} className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-sage/20 rounded-xl flex items-center justify-center">
                                <TargetIcon className="text-sage w-5 h-5" />
                            </div>
                            <h3 className="text-2xl font-serif italic text-navy">Predictive Planning</h3>
                        </div>
                        <TargetPlanner
                            targetCGPA={targetCGPA}
                            onTargetChange={setTargetCGPA}
                            planning={targetPlanning}
                        />
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="p-12 rounded-[3.5rem] bg-white border border-navy/5 shadow-sm relative overflow-hidden group hover:border-navy/10 transition-all"
                    >
                        <h4 className="font-serif italic text-2xl text-navy mb-6">Strategic Advice</h4>
                        <p className="text-navy/80 text-lg leading-relaxed mb-8 font-medium">
                            Concentrate on CA benchmarks in your <span className="text-navy font-bold">PC (Professional Core)</span> subjects. Raising these by 5% can pivot your cumulative outcome by +0.15 points.
                        </p>
                        <div className="flex items-center gap-4 py-6 border-t border-navy/5">
                            <div className="w-3 h-3 rounded-full bg-sage animate-pulse" />
                            <span className="text-[11px] font-bold uppercase tracking-widest text-navy/60">Critical Opportunity: Semester 3 ES Subject Recovery</span>
                        </div>

                        {/* Decorative element */}
                        <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                            <Sparkles className="w-32 h-32 text-navy" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Leaderboard Section */}
            <motion.div variants={itemVariants} className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-navy/5 pb-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-soft-yellow/20 rounded-2xl flex items-center justify-center shadow-inner shadow-yellow-500/10">
                                <Trophy className="text-yellow-600 w-6 h-6" />
                            </div>
                            <h3 className="text-4xl font-serif italic text-navy leading-none">The Arena.</h3>
                        </div>
                        <p className="text-navy/60 text-lg font-medium max-w-lg">A dynamic reflection of Somaiya's top academic engineering talent. Sync your performance below.</p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        {isLoading ? (
                            <div className="flex items-center gap-3 text-navy/40 text-[10px] font-black uppercase tracking-[0.3em] bg-navy/5 px-4 py-2 rounded-full border border-navy/5">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                Synchronizing...
                            </div>
                        ) : syncError ? (
                            <button
                                onClick={() => syncData()}
                                className="flex items-center gap-3 text-red-500 text-[10px] font-black uppercase tracking-[0.3em] bg-red-500/5 hover:bg-red-500/10 px-4 py-2 rounded-full border border-red-500/10 transition-all cursor-pointer group"
                            >
                                <AlertCircle className="w-3 h-3 group-hover:rotate-12 transition-transform" />
                                Offline Mode: Retry
                            </button>
                        ) : (
                            <div className="flex items-center gap-3 text-emerald-600 text-[10px] font-black uppercase tracking-[0.3em] bg-emerald-500/5 px-4 py-2 rounded-full border border-emerald-500/10">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Cloud Active
                            </div>
                        )}
                    </div>
                </div>

                {isJoining ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="backsoft-card bg-navy rounded-[4rem] p-16 text-white text-center relative overflow-hidden shadow-2xl"
                    >
                        <div className="relative z-10 max-w-lg mx-auto space-y-10">
                            <div className="space-y-4">
                                <h4 className="text-4xl font-serif italic mb-2">Claim your rank.</h4>
                                <p className="text-white/60 text-lg font-medium leading-relaxed">Your performance is world-class. Enter your cohort display name to finalize your position on the board.</p>
                            </div>

                            <form onSubmit={handleJoin} className="flex flex-col md:flex-row gap-4">
                                <input
                                    type="text"
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                    placeholder="e.g. Maharshi Dayanand"
                                    className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:ring-2 focus:ring-sage/40 transition-all font-medium text-white placeholder:text-white/30 text-lg"
                                    maxLength={24}
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    className="btn-sage py-5 px-10 shadow-2xl flex items-center justify-center gap-3 text-sm"
                                >
                                    Publish Score <Sparkles className="w-4 h-4" />
                                </button>
                            </form>

                            <button
                                onClick={() => setIsJoining(false)}
                                className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em] hover:text-white transition-colors"
                            >
                                Go Back
                            </button>
                        </div>
                        {/* Background Accents */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-sage/10 rounded-full blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-soft-blue/10 rounded-full blur-3xl pointer-events-none" />
                    </motion.div>
                ) : (
                    <div className="space-y-12">
                        <Leaderboard
                            data={leaderboardData}
                            currentUserId={currentUserId}
                        />

                        {!localStorage.getItem('hub_user_name') && !syncError && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center gap-8 py-10"
                            >
                                <div className="h-px w-24 bg-navy/5" />
                                <button
                                    onClick={() => setIsJoining(true)}
                                    className="btn-primary group flex items-center gap-4 py-6 px-16 shadow-2xl hover:scale-105 active:scale-95 transition-all text-sm"
                                >
                                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform text-sage" />
                                    Join the Competition
                                </button>
                                <p className="text-navy/30 text-[10px] uppercase font-bold tracking-[0.3em]">Identity required for global sync</p>
                            </motion.div>
                        )}
                    </div>
                )}
            </motion.div>

            {/* Print Only Footer */}
            <div className="hidden print:block text-center pt-20 border-t border-navy/10">
                <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-navy/30">Official KJSSE Academic Forecast Report • Generated via Somaiya Hub</p>
            </div>
        </motion.div>
    );
};

export default ResultsPage;
