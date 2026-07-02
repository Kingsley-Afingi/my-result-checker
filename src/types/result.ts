export interface SubjectScore {
  subject: string;
  score: number; // 0-100
}

export interface StudentResult {
  id: string;
  regNumber: string;   // e.g. "STU-2026-001"
  pin: string;          // simple access code, e.g. "482913"
  studentName: string;
  className: string;    // e.g. "SS2 Gold"
  term: string;         // e.g. "First Term"
  session: string;       // e.g. "2025/2026"
  subjects: SubjectScore[];
  createdAt: number;
  updatedAt: number;
}

export interface ComputedResult extends StudentResult {
  total: number;
  average: number;
  grade: string;
}

export function computeGrade(average: number): string {
  if (average >= 70) return "A";
  if (average >= 60) return "B";
  if (average >= 50) return "C";
  if (average >= 45) return "D";
  if (average >= 40) return "E";
  return "F";
}

export function withComputed(result: StudentResult): ComputedResult {
  const total = result.subjects.reduce((sum, s) => sum + s.score, 0);
  const average = result.subjects.length > 0 ? total / result.subjects.length : 0;
  return {
    ...result,
    total,
    average: Math.round(average * 100) / 100,
    grade: computeGrade(average),
  };
}