import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SideNav: React.FC = () => {
    const [activeSection, setActiveSection] = useState('hero');

    const sections = [
        { id: 'hero', label: 'Start' },
        { id: 'faq', label: 'FAQ' },
        { id: 'resources', label: 'Vault' },
        { id: 'about', label: 'About' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sectionElements = sections.map(s => document.getElementById(s.id));
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            sectionElements.forEach((el, i) => {
                if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
                    setActiveSection(sections[i].id);
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            window.scrollTo({
                top: el.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="fixed right-10 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-6">
            {sections.map((section) => (
                <button
                    key={section.id}
                    onClick={() => scrollTo(section.id)}
                    className="group flex items-center gap-4 justify-end outline-none"
                >
                    <AnimatePresence>
                        {activeSection === section.id && (
                            <motion.span
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40"
                            >
                                {section.label}
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <div
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${activeSection === section.id
                            ? 'h-8 bg-navy ring-4 ring-navy/5'
                            : 'bg-navy/10 hover:bg-navy/30'
                            }`}
                    />
                </button>
            ))}
        </div>
    );
};

export default SideNav;
