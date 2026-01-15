import React from 'react';

interface TargetPlannerProps {
    targetCGPA: string;
    onTargetChange: (val: string) => void;
    planning: {
        requiredSGPA: number;
        isPossible: boolean;
    } | null;
}

const TargetPlanner: React.FC<TargetPlannerProps> = ({ targetCGPA, onTargetChange, planning }) => {
    return (
        <div className="backsoft-card bg-navy text-white p-10 overflow-hidden relative rounded-[3rem]">
            <div className="relative z-10">
                <h3 className="text-2xl mb-6 text-sage italic">Future Planning.</h3>
                <div className="space-y-6">
                    <div>
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 block mb-3">Overall Target CGPA</label>
                        <div className="flex items-center gap-4">
                            <input
                                type="range" min="4" max="10" step="0.1"
                                value={targetCGPA}
                                onChange={(e) => onTargetChange(e.target.value)}
                                className="flex-1 accent-sage"
                            />
                            <span className="text-3xl font-serif">{targetCGPA}</span>
                        </div>
                    </div>

                    <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 space-y-2">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">SGPA needed in next semesters</div>
                        {planning?.isPossible ? (
                            <div className="text-5xl font-serif text-sage">
                                {planning.requiredSGPA.toFixed(2)}
                            </div>
                        ) : (
                            <div className="text-xl font-bold text-red-400 font-sans uppercase tracking-tighter">Target Unreachable</div>
                        )}
                        <div className="text-[14px] text-white/40 italic mt-4">Target based on 8-semester cycle.</div>
                    </div>
                </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-sage/10 rounded-full blur-3xl opacity-50" />
        </div>
    );
};

export default TargetPlanner;
