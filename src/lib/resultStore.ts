import type { StudentResult } from "@/types/result";

const STORAGE_KEY = "school_results_db";

function readAll(): StudentResult[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as StudentResult[]) : [];
}

function writeAll(results: StudentResult[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
}

export const resultStore = {
  getAll(): StudentResult[] {
    return readAll().sort((a, b) => b.updatedAt - a.updatedAt);
  },

  getById(id: string): StudentResult | null {
    return readAll().find((r) => r.id === id) ?? null;
  },

  /** Public lookup: requires both regNumber and pin to match (case-insensitive reg number). */
  findByRegAndPin(regNumber: string, pin: string): StudentResult | null {
    const normalized = regNumber.trim().toLowerCase();
    return (
      readAll().find(
        (r) => r.regNumber.trim().toLowerCase() === normalized && r.pin === pin.trim()
      ) ?? null
    );
  },

  regNumberExists(regNumber: string, excludeId?: string): boolean {
    const normalized = regNumber.trim().toLowerCase();
    return readAll().some(
      (r) => r.regNumber.trim().toLowerCase() === normalized && r.id !== excludeId
    );
  },

  create(data: Omit<StudentResult, "id" | "createdAt" | "updatedAt">): StudentResult {
    const now = Date.now();
    const result: StudentResult = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    const all = readAll();
    all.push(result);
    writeAll(all);
    return result;
  },

  update(id: string, data: Omit<StudentResult, "id" | "createdAt" | "updatedAt">): void {
    const all = readAll();
    const index = all.findIndex((r) => r.id === id);
    if (index === -1) throw new Error("Result not found");

    all[index] = {
      ...all[index],
      ...data,
      updatedAt: Date.now(),
    };
    writeAll(all);
  },

  delete(id: string): void {
    writeAll(readAll().filter((r) => r.id !== id));
  },

  seedIfEmpty(): void {
    if (readAll().length > 0) return;
    const sample: StudentResult[] = [
      {
        id: crypto.randomUUID(),
        regNumber: "STU-2026-001",
        pin: "482913",
        studentName: "Amina Yusuf",
        className: "SS2 Gold",
        term: "First Term",
        session: "2025/2026",
        subjects: [
          { subject: "Mathematics", score: 78 },
          { subject: "English Language", score: 65 },
          { subject: "Biology", score: 82 },
          { subject: "Chemistry", score: 71 },
        ],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ];
    writeAll(sample);
  },
};