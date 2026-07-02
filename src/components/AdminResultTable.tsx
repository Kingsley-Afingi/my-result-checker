"use client";

import { withComputed } from "@/types/result";
import type { StudentResult } from "@/types/result";

interface AdminResultTableProps {
  results: StudentResult[];
  onEdit: (result: StudentResult) => void;
  onDelete: (id: string) => void;
}

export default function AdminResultTable({ results, onEdit, onDelete }: AdminResultTableProps) {
  if (results.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-400">
        No results added yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-slate-400">
            <th className="px-4 py-3 font-normal">Student</th>
            <th className="px-4 py-3 font-normal">Reg. number</th>
            <th className="px-4 py-3 font-normal">Class</th>
            <th className="px-4 py-3 font-normal">Average</th>
            <th className="px-4 py-3 font-normal">Grade</th>
            <th className="px-4 py-3 font-normal"></th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => {
            const computed = withComputed(r);
            return (
              <tr key={r.id} className="border-b border-slate-50 last:border-0">
                <td className="px-4 py-3 font-medium text-slate-900">{r.studentName}</td>
                <td className="px-4 py-3 text-slate-500">{r.regNumber}</td>
                <td className="px-4 py-3 text-slate-500">{r.className}</td>
                <td className="px-4 py-3 text-slate-500">{computed.average}%</td>
                <td className="px-4 py-3 text-slate-500">{computed.grade}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onEdit(r)}
                    className="mr-2 text-xs text-slate-500 underline hover:text-slate-900"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(r.id)}
                    className="text-xs text-red-500 underline hover:text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}