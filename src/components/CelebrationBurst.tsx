import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CelebrationBurstProps {
    active: boolean;
    type: 'success' | 'encouraging' | 'none';
}

const CelebrationBurst: React.FC<CelebrationBurstProps> = ({ active, type }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (active && type !== 'none') {
            setIsVisible(true);

            // Play Sound Effects
            const playSound = () => {
                const isSuccess = type === 'success';
                // Success sound URL
                const successUrl = 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3';
                // Encouraging/Pop sound URL
                const encouragingUrl = 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3';

                const audio = new Audio(isSuccess ? successUrl : encouragingUrl);
                audio.volume = 0.4;
                audio.play().catch(e => console.log("Audio play blocked by browser:", e));
            };

            playSound();

            const timer = setTimeout(() => setIsVisible(false), 4000);
            return () => clearTimeout(timer);
        }
    }, [active, type]);

    if (!isVisible || type === 'none') return null;

    const isSuccess = type === 'success';

    return (
        <div className="fixed inset-0 pointer-events-none z-[200] flex items-center justify-center overflow-hidden bg-white/5 backdrop-blur-[2px]">
            {/* Elegant Radial Confetti */}
            {[...Array(50)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        scale: 0,
                        x: 0,
                        y: 0,
                        opacity: 1,
                    }}
                    animate={{
                        x: Math.cos(i * (360 / 50) * (Math.PI / 180)) * (window.innerWidth * 0.4),
                        y: Math.sin(i * (360 / 50) * (Math.PI / 180)) * (window.innerHeight * 0.4) - 100,
                        scale: [0, 1.2, 0.8],
                        opacity: [1, 1, 0],
                        rotate: [0, 180],
                    }}
                    transition={{
                        duration: 3.5,
                        ease: [0.22, 1, 0.36, 1],
                        delay: i * 0.01,
                    }}
                    className={`absolute rounded-full ${isSuccess
                        ? ['bg-sage', 'bg-soft-yellow', 'bg-soft-pink', 'bg-navy', 'bg-soft-blue'][i % 5]
                        : ['bg-navy/30', 'bg-navy/50', 'bg-navy/20'][i % 3]
                        }`}
                    style={{
                        width: `${Math.random() * 10 + 6}px`,
                        height: `${Math.random() * 10 + 6}px`,
                    }}
                />
            ))}

            {/* Achievement Text Reveal */}
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0, y: 100, filter: 'blur(20px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -50, filter: 'blur(10px)' }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="flex flex-col items-center gap-10 text-center"
                >
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="text-[12rem] drop-shadow-[0_25px_50px_rgba(0,0,0,0.15)] leading-none"
                    >
                        {isSuccess ? '🏆' : '🔥'}
                    </motion.div>

                    <div className="space-y-4">
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-9xl font-serif text-navy italic tracking-tighter"
                        >
                            {isSuccess ? 'Grand Success' : 'Strong Build'}
                        </motion.h2>

                        <div className="flex items-center justify-center gap-4">
                            <span className="h-[1px] w-12 bg-navy/10" />
                            <p className="text-[12px] font-bold uppercase tracking-[0.8em] text-navy/40">
                                {isSuccess ? 'KJSSE ELITE STATUS' : 'KJSSE GROWTH TRACK'}
                            </p>
                            <span className="h-[1px] w-12 bg-navy/10" />
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default CelebrationBurst;
