import { useState, useMemo, useEffect } from 'react';
import { COURSES_BY_SEM } from '../data/scheme_r2025.ts';
import type { Course } from '../data/scheme_r2025.ts';
import type { MarkEntry } from '../lib/calculator';
import { evaluateCourse, calculateSGPA } from '../lib/calculator';

const STORAGE_KEY = 'somaiya_hub_marks_v3'; // v3: Updated for detailed assessment structure

// --- Sub-hook: Marks State Management ---
function useMarksState() {
    const [activeSemester, setActiveSemester] = useState<number>(1);
    const [currentCourseIndex, setCurrentCourseIndex] = useState<number>(0);

    const [marks, setMarks] = useState<Record<number, Record<string, MarkEntry>>>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);

        const initialMarks: Record<number, Record<string, MarkEntry>> = {};
        for (let i = 1; i <= 8; i++) {
            initialMarks[i] = Object.fromEntries(
                (COURSES_BY_SEM[i] || []).map((c: Course) => [c.id, {
                    courseId: c.id,
                    labTutCA: 0,
                    IA: 0,
                    MSE: 0,
                    prOrProject: 0,
                    theory: 0
                }])
            );
        }
        return initialMarks;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
    }, [marks]);

    // Reset currentCourseIndex when switching semesters
    useEffect(() => {
        setCurrentCourseIndex(0);
    }, [activeSemester]);

    const handleMarkChange = (semester: number, courseId: string, newMarks: MarkEntry) => {
        setMarks(prev => ({
            ...prev,
            [semester]: {
                ...prev[semester],
                [courseId]: newMarks
            }
        }));
    };

    const handleReset = (semester?: number) => {
        const semToReset = semester ?? activeSemester;
        if (confirm(`Reset all marks for Semester ${semToReset}?`)) {
            setMarks(prev => ({
                ...prev,
                [semToReset]: Object.fromEntries(
                    (COURSES_BY_SEM[semToReset] || []).map((c: Course) => [c.id, {
                        courseId: c.id,
                        labTutCA: 0,
                        IA: 0,
                        MSE: 0,
                        prOrProject: 0,
                        theory: 0
                    }])
                )
            }));
            setCurrentCourseIndex(0);
        }
    };

    const resetAll = () => {
        if (confirm("Permanently clear ALL data for all 8 semesters?")) {
            localStorage.removeItem(STORAGE_KEY);
            window.location.reload();
        }
    };

    return {
        activeSemester,
        setActiveSemester,
        currentCourseIndex,
        setCurrentCourseIndex,
        marks,
        handleMarkChange,
        handleReset,
        resetAll
    };
}

// --- Sub-hook: Grade Calculations ---
function useGradeCalculations(marks: Record<number, Record<string, MarkEntry>>, targetCGPA: string) {
    const semesterResults = useMemo(() => {
        const results: Record<number, any[]> = {};
        for (let i = 1; i <= 8; i++) {
            results[i] = (COURSES_BY_SEM[i] || []).map((c: Course) =>
                evaluateCourse(c, marks[i]?.[c.id] || {
                    courseId: c.id,
                    labTutCA: 0,
                    IA: 0,
                    MSE: 0,
                    prOrProject: 0,
                    theory: 0
                })
            );
        }
        return results;
    }, [marks]);

    const sgpas = useMemo(() => {
        const values: number[] = [];
        for (let i = 1; i <= 8; i++) {
            values.push(calculateSGPA(semesterResults[i]));
        }
        return values;
    }, [semesterResults]);

    const overallCGPA = useMemo(() => {
        let totalGradePoints = 0;
        let totalCredits = 0;

        for (let i = 1; i <= 8; i++) {
            const semCredits = (COURSES_BY_SEM[i] || []).reduce((acc: number, c: Course) => acc + c.credits, 0);
            const semGPA = calculateSGPA(semesterResults[i]);
            if (semGPA > 0) {
                totalGradePoints += semGPA * semCredits;
                totalCredits += semCredits;
            }
        }
        const cgpa = totalCredits === 0 ? 0 : totalGradePoints / totalCredits;
        return Math.round(cgpa * 100) / 100;
    }, [semesterResults]);

    const targetPlanning = useMemo(() => {
        const target = parseFloat(targetCGPA) || 9.0;
        let totalPossibleCredits = 0;
        let earnedGradePoints = 0;
        let earnedCredits = 0;

        for (let i = 1; i <= 8; i++) {
            const semCredits = (COURSES_BY_SEM[i] || []).reduce((acc: number, c: Course) => acc + c.credits, 0);
            const semGPA = calculateSGPA(semesterResults[i]);

            totalPossibleCredits += semCredits;

            if (semGPA > 0) {
                earnedGradePoints += semGPA * semCredits;
                earnedCredits += semCredits;
            }
        }

        const remainingCredits = totalPossibleCredits - earnedCredits;
        if (remainingCredits <= 0) return null;

        const totalNeededPoints = target * totalPossibleCredits;
        const requiredFromRemaining = totalNeededPoints - earnedGradePoints;
        const requiredSGPA = requiredFromRemaining / remainingCredits;

        return {
            requiredSGPA: Math.min(10, Math.max(0, requiredSGPA)),
            isPossible: requiredSGPA <= 10
        };
    }, [semesterResults, targetCGPA]);

    const trendData = useMemo(() => {
        const target = targetPlanning?.requiredSGPA || 0;
        return sgpas.map((val, i) => {
            const isFilled = val > 0;
            return {
                label: `S${i + 1}`,
                value: isFilled ? val : target,
                isProjected: !isFilled
            };
        });
    }, [sgpas, targetPlanning]);

    return {
        semesterResults,
        sgpas,
        overallCGPA,
        targetPlanning,
        trendData
    };
}

// --- Main Hook ---
export function useCalculator() {
    const {
        activeSemester,
        setActiveSemester,
        currentCourseIndex,
        setCurrentCourseIndex,
        marks,
        handleMarkChange,
        handleReset,
        resetAll
    } = useMarksState();

    const [targetCGPA, setTargetCGPA] = useState<string>('9.0');

    const {
        semesterResults,
        overallCGPA,
        targetPlanning,
        trendData
    } = useGradeCalculations(marks, targetCGPA);

    // Derived UI state
    const isSemesterComplete = useMemo(() => {
        const currentSemCourses = COURSES_BY_SEM[activeSemester] || [];
        const currentSemMarks = marks[activeSemester] || {};
        return currentSemCourses.every((c: Course) => {
            const m = currentSemMarks[c.id];
            return m && (m.labTutCA > 0 || m.IA > 0 || m.MSE > 0 || m.prOrProject > 0 || m.theory > 0);
        });
    }, [activeSemester, marks]);

    const nextCourse = () => {
        const total = (COURSES_BY_SEM[activeSemester] || []).length;
        if (currentCourseIndex < total - 1) setCurrentCourseIndex(v => v + 1);
    };

    const prevCourse = () => {
        if (currentCourseIndex > 0) setCurrentCourseIndex(v => v - 1);
    };

    return {
        activeSemester,
        setActiveSemester,
        currentCourseIndex,
        setCurrentCourseIndex,
        nextCourse,
        prevCourse,
        isSemesterComplete,
        marks,
        semesterResults,
        currentResults: semesterResults[activeSemester],
        trendData,
        overallCGPA,
        targetCGPA,
        setTargetCGPA,
        targetPlanning,
        handleMarkChange,
        handleReset,
        resetAll
    };
}
