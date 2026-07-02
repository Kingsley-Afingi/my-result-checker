"use client";

import { useState } from "react";
import { resultStore } from "@/lib/resultStore";
import type { StudentResult } from "@/types/result";

interface ResultSearchFormProps {
  onFound: (result: StudentResult) => void;
  onNotFound: () => void;
}

export default function ResultSearchForm({ onFound, onNotFound }: ResultSearchFormProps) {
  const [regNumber, setRegNumber] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!regNumber.trim() || !pin.trim()) {
      setError("Enter both your registration number and PIN.");
      return;
    }

    setChecking(true);
    const result = resultStore.findByRegAndPin(regNumber, pin);
    setChecking(false);

    if (!result) {
      setError("No result found for that registration number and PIN.");
      onNotFound();
      return;
    }

    onFound(result);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="mb-1 text-base font-medium text-slate-900">Check your result</h2>
      <p className="mb-4 text-sm text-slate-500">
        Enter your registration number and result PIN.
      </p>

      <div className="flex flex-col gap-3">
        <input
          value={regNumber}
          onChange={(e) => setRegNumber(e.target.value)}
          placeholder="Registration number (e.g. STU-2026-001)"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
        <input
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="Result PIN"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-500"
        />
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={checking}
        className="mt-4 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
      >
        {checking ? "Checking..." : "Check result"}
      </button>

      <p className="mt-3 text-center text-xs text-slate-400">
        Try the sample: STU-2026-001 / 482913
      </p>
    </form>
  );
}