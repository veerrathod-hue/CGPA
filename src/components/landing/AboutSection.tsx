import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Search, Layout } from 'lucide-react';

const AboutSection: React.FC = () => {
    const steps = [
        {
            icon: <Search className="w-6 h-6 text-sage" />,
            title: "R-2025 Verification",
            description: "Built-in GPA logic that follows the official Somaiya R-2025 dual-pass rule: 35% in ESE and 45% overall."
        },
        {
            icon: <Shield className="w-6 h-6 text-soft-blue" />,
            title: "Zero-Login Sync",
            description: "Your results are globally synced and safe. We use a unique device-ID to preserve your rankings without ever asking for an email."
        },
        {
            icon: <Layout className="w-6 h-6 text-soft-pink" />,
            title: "8-Semester Blueprint",
            description: "Plan your entire engineering degree. Log existing results and forecast future ones to see your cumulative trajectory."
        },
        {
            icon: <Zap className="w-6 h-6 text-soft-yellow" />,
            title: "Real-Time Ranking",
            description: "See where you stand in the Somaiya cohort. Our leaderboard updates live as the community entries come in."
        }
    ];

    return (
        <section id="about" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header Block */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 space-y-6"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full bg-navy/5 border border-navy/10">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-navy/40">About the Architecture</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl leading-[1.1] max-w-4xl italic">
                        Built for Somaiya students, <br />
                        <span className="text-navy/40 not-italic">by engineering clarity.</span>
                    </h2>
                    <p className="text-xl text-navy/60 max-w-2xl font-medium leading-relaxed">
                        The Somaiya Hub isn't just a calculator. It's a predictive roadmap that translates complex university grading into a simple, competitive, and strategy-driven experience.
                    </p>
                </motion.div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-10 border border-navy/5 group hover:border-navy/10 transition-all cursor-default rounded-[2.5rem]"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-navy/5 flex items-center justify-center mb-10 transition-transform group-hover:scale-110 group-hover:rotate-3">
                                {step.icon}
                            </div>
                            <h3 className="text-2xl font-serif italic mb-4">{step.title}</h3>
                            <p className="text-navy/50 text-sm leading-relaxed font-medium">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
