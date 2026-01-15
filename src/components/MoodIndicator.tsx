import React from 'react';
import { motion } from 'framer-motion';

interface MoodIndicatorProps {
    cgpa: number;
}

const MoodIndicator: React.FC<MoodIndicatorProps> = ({ cgpa }) => {
    // Determine mood based on CGPA
    let mood = 'neutral';
    let message = 'Keep pushing!';
    let color = 'text-navy/40';

    if (cgpa >= 9) {
        mood = 'excellent';
        message = 'You are a Rockstar!';
        color = 'text-sage';
    } else if (cgpa >= 8) {
        mood = 'great';
        message = 'Outstanding Work!';
        color = 'text-sage/60';
    } else if (cgpa >= 7) {
        mood = 'good';
        message = 'Solid Progress.';
        color = 'text-soft-blue';
    } else if (cgpa > 0) {
        mood = 'focused';
        message = 'Stay Focused.';
        color = 'text-soft-yellow';
    } else {
        mood = 'none';
        message = 'Ready to begin?';
    }

    const variants: import('framer-motion').Variants = {
        animate: {
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
    };


    return (
        <div className="flex flex-col items-center gap-4">
            <motion.div
                variants={variants}
                animate="animate"
                className={`w-24 h-24 rounded-full bg-white border-4 border-navy/5 shadow-inner flex items-center justify-center text-4xl`}
            >
                {mood === 'excellent' && '🤩'}
                {mood === 'great' && '😎'}
                {mood === 'good' && '😊'}
                {mood === 'focused' && '🧐'}
                {mood === 'neutral' && '😐'}
                {mood === 'none' && '👋'}
            </motion.div>
            <div className="text-center">
                <div className={`text-xs font-bold uppercase tracking-widest ${color}`}>{message}</div>
            </div>
        </div>
    );
};

export default MoodIndicator;
