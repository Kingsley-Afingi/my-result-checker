"use client";

import { withComputed } from "@/types/result";
import type { StudentResult } from "@/types/result";

interface ResultCardProps {
  result: StudentResult;
  onClose?: () => void;
}

export default function ResultCard({ result, onClose }: ResultCardProps) {
  const computed = withComputed(result);

  return (
    <div className="mx-auto w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between border-b border-slate-100 pb-4">
        <div>
          <p className="text-base font-medium text-slate-900">{result.studentName}</p>
          <p className="text-sm text-slate-500">
            {result.regNumber} · {result.className}
          </p>
          <p className="text-sm text-slate-500">
            {result.term}, {result.session}
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-xs text-slate-400 underline hover:text-slate-700"
          >
            Check another
          </button>
        )}
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400">
            <th className="pb-2 font-normal">Subject</th>
            <th className="pb-2 text-right font-normal">Score</th>
          </tr>
        </thead>
        <tbody>
          {result.subjects.map((s, i) => (
            <tr key={i} className="border-t border-slate-100">
              <td className="py-2 text-slate-700">{s.subject}</td>
              <td className="py-2 text-right font-medium text-slate-900">{s.score}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-slate-50 p-3 text-center">
        <div>
          <p className="text-xs text-slate-400">Total</p>
          <p className="text-sm font-medium text-slate-900">{computed.total}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Average</p>
          <p className="text-sm font-medium text-slate-900">{computed.average}%</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Grade</p>
          <p className="text-sm font-medium text-slate-900">{computed.grade}</p>
        </div>
      </div>
    </div>
  );
}