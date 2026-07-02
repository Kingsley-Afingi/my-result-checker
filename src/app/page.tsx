

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import ResultSearchForm from "@/components/ResultSearchForm";
import ResultCard from "@/components/ResultCard";
import type { StudentResult } from "@/types/result";

export default function Home() {
  const [foundResult, setFoundResult] = useState<StudentResult | null>(null);

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-10">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-5 flex justify-center">
            <Image
              src="/images/logo.jpg"
              alt="Federal Polytechnic Nasarawa Logo"
              width={120}
              height={120}
              priority
              className="rounded-full border-4 border-green-600 shadow-xl"
            />
          </div>

          <h2 className="text-lg font-semibold uppercase tracking-widest text-green-700">
            Federal Polytechnic Nasarawa
          </h2>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            Computer Science Department
          </h1>

          <p className="mt-3 text-slate-600">
            Online Result Checking Portal
          </p>
        </div>

        {/* Search Form / Result */}
        {!foundResult ? (
          <ResultSearchForm
            onFound={setFoundResult}
            onNotFound={() => setFoundResult(null)}
          />
        ) : (
          <ResultCard
            result={foundResult}
            onClose={() => setFoundResult(null)}
          />
        )}

        {/* Admin Link */}
        <Link
          href="/admin"
          className="mt-8 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-green-700"
        >
          Admin Login
        </Link>

        {/* Footer */}
        <footer className="mt-10 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Federal Polytechnic Nasarawa</p>
          <p>Computer Science Department</p>
        </footer>
      </div>
    </main>
  );
}