import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Target as TargetIcon, Sparkles, Info } from 'lucide-react';
import MoodIndicator from '../MoodIndicator';

interface HeroProps {
    onStartClick: () => void;
    motivation: string;
    cgpa: number;
}

const Hero: React.FC<HeroProps> = ({ onStartClick, motivation, cgpa }) => {
    return (
        <section id="hero" className="min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-20 items-center pt-20">
            <div className="order-2 lg:order-1">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-4 px-4 py-2 rounded-full bg-sage/20 border border-sage/40 text-navy text-[10px] font-bold tracking-[0.2em] uppercase mb-10"
                >
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-3 h-3" />
                        Calculate Your CGPA
                    </div>
                    <a
                        href="#about"
                        className="w-5 h-5 rounded-full bg-navy/5 hover:bg-navy/10 flex items-center justify-center transition-colors border border-navy/5"
                        title="How it works"
                    >
                        <Info className="w-2.5 h-2.5" />
                    </a>
                </motion.div>
                <h1 className="mb-10">
                    Calculate<br />
                    <span className="italic text-navy/70">Academic </span> Destiny.
                </h1>
                <p className="mb-12 text-navy/80 text-xl font-medium tracking-tight">
                    {motivation}
                </p>
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={onStartClick}
                        className="btn-primary flex items-center gap-3 group"
                    >
                        Enter Calculator
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <a href="#resources" className="btn-outline flex items-center gap-2">
                        Syllabus Hub
                        <ExternalLink className="w-4 h-4" />
                    </a>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative h-[650px] order-1 lg:order-2"
            >
                <div className="absolute inset-0 bg-navy rounded-[3.5rem] shadow-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy/80 p-16 flex flex-col justify-between text-white">
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center">
                                <TargetIcon className="text-navy w-6 h-6" />
                            </div>
                            <h2 className="text-5xl border-l-4 border-sage pl-6 italic drop-shadow-[0_4px_15px_rgba(255,255,255,0.1)]">Targeting the 10.0 bracket.</h2>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-white/70">
                                <span className="w-12 h-[1px] bg-white/20" />
                                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white">KJSSE Performance Tool v2</span>
                            </div>
                            <p className="text-white text-lg font-medium">Predicting required marks for R-2025 Semester 2, 3, and beyond.</p>
                        </div>
                    </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                    className="absolute -top-12 -right-8 w-64 p-8 glass-dark bg-background/95 backdrop-blur-2xl shadow-2xl animate-float border-2 border-sage/50 rounded-[2rem]"
                    style={{ animationDelay: '0s' }}
                >
                    <MoodIndicator cgpa={cgpa} />
                </motion.div>

                <motion.div
                    className="absolute bottom-20 -left-16 w-80 p-8 glass-dark bg-white/95 backdrop-blur-2xl shadow-2xl animate-float rounded-[2.5rem]"
                    style={{ animationDelay: '1.5s' }}
                >
                    <div className="text-[10px] uppercase font-bold tracking-widest text-navy/60 mb-4">Degree Snapshot</div>
                    <div className="flex items-end gap-2 mb-6">
                        <div className="text-6xl font-serif text-navy drop-shadow-[0_2px_10px_rgba(197,216,170,0.4)]">{cgpa.toFixed(2)}</div>
                        <div className="text-xs font-bold text-navy/70 mb-2 uppercase">CGPA</div>
                    </div>
                    <div className="h-1.5 w-full bg-navy/5 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(cgpa / 10) * 100}%` }}
                            className="h-full bg-sage"
                        />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
