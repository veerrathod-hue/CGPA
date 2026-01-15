import type { Course } from '../data/scheme_r2025';

export interface MarkEntry {
    courseId: string;
    labTutCA: number;
    IA: number;
    MSE: number;
    prOrProject: number;
    theory: number;
}

export interface CourseResult {
    course: Course;
    totalMarks: number;
    percentage: number;
    grade: string;
    gradePoint: number;
    passed: boolean;
    failReason?: string;
}

/**
 * Official KJSCE/Somaiya Vidyavihar Grade Point Calculation
 * Based on standard credit-based grading system
 */
export const calculateGrade = (percentage: number): { grade: string; gradePoint: number } => {
    // Standard KJSCE grading scale (most common pattern)
    if (percentage >= 85) return { grade: 'AA', gradePoint: 10 };
    if (percentage >= 75) return { grade: 'AB', gradePoint: 9 };
    if (percentage >= 65) return { grade: 'BB', gradePoint: 8 };
    if (percentage >= 55) return { grade: 'BC', gradePoint: 7 };
    if (percentage >= 50) return { grade: 'CC', gradePoint: 6 };
    if (percentage >= 45) return { grade: 'CD', gradePoint: 5 };
    if (percentage >= 40) return { grade: 'DD', gradePoint: 4 };
    return { grade: 'FF', gradePoint: 0 };
};

export const evaluateCourse = (course: Course, marks: MarkEntry): CourseResult => {
    const { labTutCA, IA, MSE, prOrProject, theory } = marks;
    const { scheme } = course;

    const total = labTutCA + IA + MSE + prOrProject + theory;
    const percentage = (total / scheme.total) * 100;

    // ESE component is theory + prOrProject
    const eseTotal = theory + prOrProject;
    const eseMax = scheme.theory + scheme.prOrProject;
    const esePercentage = eseMax > 0 ? (eseTotal / eseMax) * 100 : 100;

    let passed = true;
    let failReason = '';

    // Official KJSCE passing criteria:
    // 1. Minimum 35% in ESE (Theory + PR/OR/Project combined)
    // 2. Minimum 45% overall (Total)
    if (eseMax > 0 && scheme.minEsePercent > 0 && esePercentage < scheme.minEsePercent) {
        passed = false;
        failReason = `Failed ESE head (Min ${scheme.minEsePercent}%)`;
    } else if (percentage < scheme.minTotalPercent) {
        passed = false;
        failReason = `Failed Total (Min ${scheme.minTotalPercent}%)`;
    }

    const { grade, gradePoint } = passed ? calculateGrade(percentage) : { grade: 'FF', gradePoint: 0 };

    return {
        course,
        totalMarks: total,
        percentage: Math.round(percentage * 100) / 100, // Round to 2 decimals
        grade,
        gradePoint,
        passed,
        failReason: passed ? undefined : failReason,
    };
};

/**
 * Calculate SGPA (Semester Grade Point Average)
 * Formula: SGPA = Σ(Ci × Gi) / ΣCi
 * where Ci = credits for course i, Gi = grade point for course i
 */
export const calculateSGPA = (results: CourseResult[]): number => {
    const totalGradePoints = results.reduce((acc, res) => acc + (res.gradePoint * res.course.credits), 0);
    const totalCredits = results.reduce((acc, res) => acc + res.course.credits, 0);

    if (totalCredits === 0) return 0;
    const sgpa = totalGradePoints / totalCredits;
    return Math.round(sgpa * 100) / 100; // Round to 2 decimal places
};

/**
 * Calculate CGPA (Cumulative Grade Point Average)
 * Formula: CGPA = Σ(SGPAi × Ci) / ΣCi
 * where SGPAi = SGPA of semester i, Ci = total credits in semester i
 */
export const calculateCGPA = (semesterResults: { sgpa: number; credits: number }[]): number => {
    const totalWeightedPoints = semesterResults.reduce((acc, sem) => acc + (sem.sgpa * sem.credits), 0);
    const totalCredits = semesterResults.reduce((acc, sem) => acc + sem.credits, 0);

    if (totalCredits === 0) return 0;
    const cgpa = totalWeightedPoints / totalCredits;
    return Math.round(cgpa * 100) / 100; // Round to 2 decimal places
};
