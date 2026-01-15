import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Calculator } from 'lucide-react';

interface NavbarProps {
    onLogoClick: () => void;
    onLaunchClick: () => void;
    view: 'landing' | 'calculator' | 'results';
}

const Navbar: React.FC<NavbarProps> = ({ onLogoClick, onLaunchClick, view }) => {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-6 pointer-events-none print:hidden">
            <div
                className={`
                    pointer-events-auto
                    flex items-center justify-between px-8 py-3 
                    w-full max-w-5xl rounded-[2.5rem] transition-all duration-500
                    ${isScrolled
                        ? 'bg-white/40 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.05)]'
                        : 'bg-transparent border border-transparent'}
                `}
            >
                <div className="flex items-center gap-3 group cursor-pointer" onClick={onLogoClick}>
                    <div className="w-10 h-10 bg-navy rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-navy/10">
                        <Calculator className="text-white w-5 h-5" />
                    </div>
                    <div className="text-xl font-serif font-black tracking-tighter text-navy uppercase">Somaiya Hub</div>
                </div>

                <div className="flex items-center gap-4">
                    {/* Navigation Buttons: Show in landing view */}
                    {view === 'landing' && (
                        <div className="flex items-center gap-2">
                            <motion.button
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onLaunchClick}
                                className="w-12 h-12 bg-navy text-white rounded-full flex items-center justify-center shadow-xl shadow-navy/20 hover:bg-navy/90 transition-all border-2 border-white/20"
                                title="Enter Calculator"
                            >
                                <Calculator className="w-5 h-5" />
                            </motion.button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
