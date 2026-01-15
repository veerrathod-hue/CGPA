import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
    const [isPointer, setIsPointer] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 150 };
    const sx = useSpring(cursorX, springConfig);
    const sy = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            if (!isVisible) setIsVisible(true);

            cursorX.set(e.clientX);
            cursorY.set(e.clientY);

            const target = e.target as HTMLElement;
            if (!target) return;

            // Check if the current element or its parent is a link/button or has cursor-pointer class
            const hasPointerStyle = window.getComputedStyle(target).cursor === 'pointer';
            const isClickable = target.closest('button, a, [role="button"], .cursor-pointer');

            setIsPointer(hasPointerStyle || !!isClickable);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener('mousemove', moveCursor);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [cursorX, cursorY, isVisible]);

    return (
        <>
            <style>{`
        * { cursor: none !important; }
        @media (max-width: 768px) {
          * { cursor: auto !important; }
          .custom-cursor { display: none; }
        }
      `}</style>

            <motion.div
                className="custom-cursor fixed top-0 left-0 w-12 h-12 pointer-events-none z-[9999] flex items-center justify-center"
                style={{
                    x: sx,
                    y: sy,
                    translateX: '-50%',
                    translateY: '-50%',
                    opacity: isVisible ? 1 : 0,
                }}
            >
                {/* Main large ring - Now bolder and with blur */}
                <motion.div
                    className="absolute inset-0 border-2 rounded-full backdrop-blur-[1px]"
                    animate={{
                        scale: isPointer ? 1.2 : 0.8,
                        borderColor: isPointer ? 'rgba(26, 29, 33, 0.6)' : 'rgba(26, 29, 33, 0.3)',
                        backgroundColor: isPointer ? 'rgba(197, 216, 170, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                        borderWidth: isPointer ? '3px' : '2px'
                    }}
                    transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                />

                {/* Inner solid dot - Larger for better visibility */}
                <motion.div
                    className="w-2 h-2 bg-navy rounded-full shadow-lg shadow-navy/20"
                    animate={{
                        scale: isPointer ? 0.5 : 1,
                        opacity: isPointer ? 0.3 : 1
                    }}
                />

                {/* Pointer specific Glow - More aggressive visibility */}
                <motion.div
                    className="absolute w-4 h-4 bg-sage rounded-full shadow-[0_0_20px_rgba(197,216,170,0.8)]"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: isPointer ? 1 : 0,
                        opacity: isPointer ? 1 : 0
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
            </motion.div>
        </>
    );
};

export default CustomCursor;
