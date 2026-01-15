import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="py-24 border-t border-navy/5 px-6 text-center mt-20">
            <div className="text-xl font-serif font-black mb-4 tracking-tight">SOMAIYA HUB</div>
            <div className="flex items-center justify-center gap-2">
                <span className="text-navy/20 text-[10px] uppercase font-black tracking-[0.4em]">With</span>
                <span className="text-red-400">❤️</span>
                <span className="text-navy/40 text-[10px] uppercase font-black tracking-[0.4em]">Veer</span>
            </div>
        </footer>
    );
};

export default Footer;
