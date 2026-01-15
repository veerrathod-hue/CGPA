import React from 'react';
import { LayoutDashboard, Search, BookOpen, RotateCcw } from 'lucide-react';

const Resources: React.FC = () => {
    return (
        <section id="resources" className="py-40">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                    <div className="lg:col-span-5">
                        <h2 className="mb-8">Essential <span className="text-navy/20">Tooling.</span></h2>
                        <p className="text-navy/50 text-lg font-medium leading-relaxed">Curated official resources to help you stay ahead of the SVU administrative requirements and academic standards.</p>
                    </div>
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <a href="https://myaccount.somaiya.edu/#/login?login_from_lms=1&site_url=https:%2F%2Fclassroster.somaiya.edu%2Fsignin-response" target="_blank" className="p-10 rounded-[2.5rem] bg-navy text-white hover:scale-[1.02] transition-transform shadow-2xl">
                            <LayoutDashboard className="w-8 h-8 text-white mb-6" />
                            <h4 className="text-xl font-bold mb-2">Class Roster</h4>
                            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">Official SVU portal</p>
                        </a>
                        <div className="p-10 rounded-[2.5rem] bg-soft-yellow/20 border-2 border-soft-yellow hover:scale-[1.02] transition-transform">
                            <a href="https://drive.google.com/drive/folders/1M7Y4kT-mBATuKI3D6cJPXKsAjlP0pVxj?usp=drive_link" target="_blank">
                                <Search className="w-8 h-8 text-navy mb-6" />
                                <h4 className="text-xl font-bold mb-2">Syllabus & Notes</h4>
                                <p className="text-navy/40 text-xs font-semibold tracking-widest font-sans">2025-2029</p>
                            </a>
                        </div>
                        <div className="p-10 rounded-[2.5rem] bg-soft-pink/20 border-2 border-soft-pink hover:scale-[1.02] transition-transform">
                            <BookOpen className="w-8 h-8 text-navy mb-6" />
                            <h4 className="text-xl font-bold mb-2">Curated Textbooks</h4>
                            <p className="text-navy/40 text-xs font-semibold tracking-widest">Coming Soon</p>
                        </div>
                        <div className="p-10 rounded-[2.5rem] bg-sage/20 border-2 border-sage hover:scale-[1.02] transition-transform">
                            <RotateCcw className="w-8 h-8 text-navy mb-6" />
                            <h4 className="text-xl font-bold mb-2">Maker Space Hub</h4>
                            <p className="text-navy/40 text-xs font-semibold tracking-widest">Coming Soon</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resources;
