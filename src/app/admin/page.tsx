"use client";

import { useEffect, useState } from "react";
import { useResultStore } from "@/hooks/useResultStore";
import AdminResultForm from "@/components/AdminResultForm";
import AdminResultTable from "@/components/AdminResultTable";
import type { StudentResult } from "@/types/result";

export default function AdminPage() {
  const { results, loaded, createResult, updateResult, deleteResult, regNumberExists } =
    useResultStore();
  const [editingResult, setEditingResult] = useState<StudentResult | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted || !loaded) return null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium text-slate-900">Admin dashboard</h1>
          <p className="text-sm text-slate-500">Manage student results.</p>
        </div>
        <a href="/" className="text-xs text-slate-400 underline hover:text-slate-700">
          Back to result checker
        </a>
      </div>

      <div className="mb-8">
        <AdminResultForm
          editingResult={editingResult}
          regNumberExists={regNumberExists}
          onCreate={createResult}
          onUpdate={(id, data) => {
            updateResult(id, data);
            setEditingResult(null);
          }}
          onCancelEdit={() => setEditingResult(null)}
        />
      </div>

      <AdminResultTable results={results} onEdit={setEditingResult} onDelete={deleteResult} />
    </main>
  );
}