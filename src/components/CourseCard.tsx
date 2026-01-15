import React from 'react';
import { motion } from 'framer-motion';
import type { Course } from '../data/scheme_r2025';
import type { MarkEntry } from '../lib/calculator';

interface CourseCardProps {
    course: Course;
    marks: MarkEntry;
    onChange: (marks: MarkEntry) => void;
    isSimulating?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, marks, onChange, isSimulating }) => {
    const handleInputChange = (field: keyof MarkEntry, value: string) => {
        const numValue = value === '' ? 0 : parseFloat(value);
        onChange({ ...marks, [field]: numValue });
    };

    const getCategoryStyles = (category: string) => {
        switch (category) {
            case 'BS': return 'bg-soft-blue/5 border-soft-blue/20';
            case 'ES': return 'bg-soft-yellow/5 border-soft-yellow/20';
            case 'PC': return 'bg-soft-pink/5 border-soft-pink/20';
            case 'HS': return 'bg-sage/5 border-sage/20';
            case 'HSS': return 'bg-sage/5 border-sage/20';
            case 'VAC': return 'bg-soft-pink/5 border-soft-pink/20';
            default: return 'bg-white border-navy/5';
        }
    };

    // Build input fields dynamically based on scheme
    const inputFields = [
        { label: 'Lab/Tut CA', field: 'labTutCA' as const, max: course.scheme.labTutCA },
        { label: 'Internal Assessment (IA)', field: 'IA' as const, max: course.scheme.IA },
        { label: 'Mid Sem Exam (MSE)', field: 'MSE' as const, max: course.scheme.MSE },
        { label: 'PR/OR/Project', field: 'prOrProject' as const, max: course.scheme.prOrProject },
        { label: 'Theory Exam', field: 'theory' as const, max: course.scheme.theory },
    ].filter(f => f.max > 0);

    const eseMax = course.scheme.theory + course.scheme.prOrProject;
    const hasESE = eseMax > 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-8 rounded-[2rem] border transition-all ${getCategoryStyles(course.category)} ${isSimulating ? 'ring-2 ring-navy' : 'shadow-sm'}`}
        >
            <div className="flex justify-between items-start mb-6">
                <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/60 mb-1 block">
                        {course.category} • {course.credits} Credits
                    </span>
                    <h3 className="text-xl font-serif text-navy leading-snug">{course.name}</h3>
                </div>
                <div className="text-[10px] font-bold font-sans bg-navy text-white px-2 py-1 rounded-md">
                    {course.code}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inputFields.map(({ label, field, max }) => (
                    <div key={field} className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-navy/70 block">
                            {label}
                        </label>
                        <input
                            type="number"
                            value={marks[field] || ''}
                            onChange={(e) => handleInputChange(field, e.target.value)}
                            placeholder={`Max ${max}`}
                            className="w-full bg-white border border-navy/10 rounded-xl px-4 py-3 text-navy font-bold focus:outline-none focus:ring-4 focus:ring-sage/20 transition-all text-xl"
                        />
                    </div>
                ))}
            </div>

            {hasESE && course.scheme.minEsePercent > 0 && (
                <div className="mt-8 pt-6 border-t border-navy/5 flex items-center justify-between">
                    <span className="text-[10px] text-navy/60 italic font-bold tracking-tight">
                        ESE Pass Target: {Math.ceil(eseMax * (course.scheme.minEsePercent / 100))}
                    </span>

                </div>
            )}
        </motion.div>
    );
};

export default CourseCard;
