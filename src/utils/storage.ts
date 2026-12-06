import { AttemptRecord, Question, StudentProfile, StudentUser } from '../types';

export const STORAGE_KEYS = {
  guestVisits: 'guestVisits',
  studentUsers: 'studentUsers',
  students: 'students',
  attempts: 'attempts',
  customQuestions: 'customQuestions',
  activeStudent: 'activeStudent',
} as const;

export function getStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function setStore<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function incrementGuestVisits(): number {
  try {
    const current = Number(localStorage.getItem(STORAGE_KEYS.guestVisits) || 0);
    const next = Number.isFinite(current) ? current + 1 : 1;
    localStorage.setItem(STORAGE_KEYS.guestVisits, String(next));
    return next;
  } catch {
    return 1;
  }
}

export function readStudentUsers(): StudentUser[] {
  return getStore<StudentUser[]>(STORAGE_KEYS.studentUsers, []);
}

export function readStudents(): StudentProfile[] {
  return getStore<StudentProfile[]>(STORAGE_KEYS.students, []);
}

export function readAttempts(): AttemptRecord[] {
  return getStore<AttemptRecord[]>(STORAGE_KEYS.attempts, []);
}

export function readCustomQuestions(): Question[] {
  return getStore<Question[]>(STORAGE_KEYS.customQuestions, []);
}

export function exportStatsCsv(
  students: StudentProfile[],
  attempts: AttemptRecord[]
): void {
  const rows: Array<Array<string | number>> = [
    ['Ho ten', 'Lop', 'So luot', 'Diem trung binh', 'Cac bai da luyen'],
  ];

  students.forEach((student) => {
    const matched = attempts.filter(
      (a) => a.name === student.name && a.cl === student.cl
    );
    const avg = matched.length
      ? (matched.reduce((sum, item) => sum + item.score, 0) / matched.length).toFixed(2)
      : '';
    const practicedIds = [...new Set(matched.flatMap((item) => item.topics || []))].sort(
      (a, b) => a - b
    );
    rows.push([
      student.name,
      student.cl,
      matched.length,
      avg,
      practicedIds.join(';'),
    ]);
  });

  const csvContent =
    '\uFEFF' +
    rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'thong-ke-tin-hoc-10.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
