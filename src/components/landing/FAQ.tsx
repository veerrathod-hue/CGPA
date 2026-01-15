import React from 'react';

const FAQ: React.FC = () => {
    return (
        <section id="faq" className="bg-white border-y border-navy/5 py-40">
            <div className="max-w-4xl mx-auto px-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-navy/30 mb-6 block text-center">Frequently Asked Questions</span>
                <h2 className="text-center mb-20 italic underline decoration-sage/30 underline-offset-8">Decoding R-2025 Rules.</h2>

                <div className="space-y-12">
                    <div className="group transition-all p-8 rounded-3xl hover:bg-navy/5">
                        <h4 className="text-2xl font-serif text-navy mb-4 group-hover:text-sage transition-colors">What are the passing criteria for theory courses?</h4>
                        <p className="text-navy/50 leading-relaxed font-medium">Under R-2025, you must secure at least 45% overall (CA + ESE combined) AND a minimum of 35% specifically in the End Semester Examination (ESE). Failing either head results in an F grade.</p>
                    </div>
                    <div className="group transition-all p-8 rounded-3xl hover:bg-navy/5">
                        <h4 className="text-2xl font-serif text-navy mb-4 group-hover:text-sage transition-colors">How do credits affect my SGPA?</h4>
                        <p className="text-navy/50 leading-relaxed font-medium">Courses with higher credits (marked 3 or 4) have a larger weight in your calculations. A generic 4-credit course affects your GPA twice as much as a 2-credit course like Biology.</p>
                    </div>
                    <div className="group transition-all p-8 rounded-3xl hover:bg-navy/5">
                        <h4 className="text-2xl font-serif text-navy mb-4 group-hover:text-sage transition-colors">What happens if I fail the Continuous Assessment (CA)?</h4>
                        <p className="text-navy/50 leading-relaxed font-medium">If your CA score is below the carry-forward threshold (typically 45%), these marks won't be valid for future backlog attempts, requiring you to repeat the CA process on the college portal.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
