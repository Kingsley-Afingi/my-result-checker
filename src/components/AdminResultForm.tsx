"use client";

import { useEffect, useState } from "react";
import type { StudentResult, SubjectScore } from "@/types/result";

interface AdminResultFormProps {
  editingResult: StudentResult | null;
  regNumberExists: (regNumber: string, excludeId?: string) => boolean;
  onCreate: (data: Omit<StudentResult, "id" | "createdAt" | "updatedAt">) => void;
  onUpdate: (id: string, data: Omit<StudentResult, "id" | "createdAt" | "updatedAt">) => void;
  onCancelEdit: () => void;
}

const emptySubject: SubjectScore = { subject: "", score: 0 };

export default function AdminResultForm({
  editingResult,
  regNumberExists,
  onCreate,
  onUpdate,
  onCancelEdit,
}: AdminResultFormProps) {
  const [regNumber, setRegNumber] = useState("");
  const [pin, setPin] = useState("");
  const [studentName, setStudentName] = useState("");
  const [className, setClassName] = useState("");
  const [term, setTerm] = useState("First Term");
  const [session, setSession] = useState("2025/2026");
  const [subjects, setSubjects] = useState<SubjectScore[]>([{ ...emptySubject }]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editingResult) {
      setRegNumber(editingResult.regNumber);
      setPin(editingResult.pin);
      setStudentName(editingResult.studentName);
      setClassName(editingResult.className);
      setTerm(editingResult.term);
      setSession(editingResult.session);
      setSubjects(editingResult.subjects.length > 0 ? editingResult.subjects : [{ ...emptySubject }]);
    } else {
      resetForm();
    }
  }, [editingResult]);

  function resetForm() {
    setRegNumber("");
    setPin(String(Math.floor(100000 + Math.random() * 900000)));
    setStudentName("");
    setClassName("");
    setTerm("First Term");
    setSession("2025/2026");
    setSubjects([{ ...emptySubject }]);
  }

  function updateSubject(index: number, field: keyof SubjectScore, value: string) {
    setSubjects((prev) =>
      prev.map((s, i) =>
        i === index
          ? { ...s, [field]: field === "score" ? Number(value) : value }
          : s
      )
    );
  }

  function addSubjectRow() {
    setSubjects((prev) => [...prev, { ...emptySubject }]);
  }

  function removeSubjectRow(index: number) {
    setSubjects((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!regNumber.trim() || !pin.trim() || !studentName.trim() || !className.trim()) {
      setError("Fill in all student details.");
      return;
    }

    const validSubjects = subjects.filter((s) => s.subject.trim());
    if (validSubjects.length === 0) {
      setError("Add at least one subject with a score.");
      return;
    }

    if (regNumberExists(regNumber, editingResult?.id)) {
      setError("That registration number is already in use.");
      return;
    }

    const data = {
      regNumber: regNumber.trim(),
      pin: pin.trim(),
      studentName: studentName.trim(),
      className: className.trim(),
      term,
      session,
      subjects: validSubjects,
    };

    if (editingResult) {
      onUpdate(editingResult.id, data);
    } else {
      onCreate(data);
      resetForm();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-4 text-sm font-medium text-slate-700">
        {editingResult ? "Edit result" : "Add new result"}
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Student full name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
        <input
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          placeholder="Class (e.g. SS2 Gold)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
        <input
          value={regNumber}
          onChange={(e) => setRegNumber(e.target.value)}
          placeholder="Registration number"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
        <input
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="Result PIN"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Term (e.g. First Term)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
        <input
          value={session}
          onChange={(e) => setSession(e.target.value)}
          placeholder="Session (e.g. 2025/2026)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
      </div>

      <div className="mt-4">
        <p className="mb-2 text-sm font-medium text-slate-700">Subjects</p>
        <div className="flex flex-col gap-2">
          {subjects.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={s.subject}
                onChange={(e) => updateSubject(i, "subject", e.target.value)}
                placeholder="Subject name"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={s.score}
                onChange={(e) => updateSubject(i, "score", e.target.value)}
                placeholder="Score"
                className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
              />
              <button
                type="button"
                onClick={() => removeSubjectRow(i)}
                className="rounded-lg border border-slate-300 px-2 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600"
                aria-label="Remove subject"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addSubjectRow}
          className="mt-2 text-sm text-slate-500 underline hover:text-slate-900"
        >
          + Add subject
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          {editingResult ? "Save changes" : "Add result"}
        </button>
        {editingResult && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}