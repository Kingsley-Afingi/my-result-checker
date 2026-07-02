// "use client";

// import { useState } from "react";
// import ResultSearchForm from "@/components/ResultSearchForm";
// import ResultCard from "@/components/ResultCard";
// import type { StudentResult } from "@/types/result";

// export default function Home() {
//   const [foundResult, setFoundResult] = useState<StudentResult | null>(null);

//   return (
//     <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 py-10">
//       <div className="mb-8 text-center">
//         <h1 className="text-xl font-medium text-slate-900">Greenfield High School</h1>
//         <p className="text-sm text-slate-500">Online result checking portal</p>
//       </div>

//       {!foundResult ? (
//         <ResultSearchForm onFound={setFoundResult} onNotFound={() => setFoundResult(null)} />
//       ) : (
//         <ResultCard result={foundResult} onClose={() => setFoundResult(null)} />
//       )}

      
//         href="/admin"
//         className="mt-8 text-xs text-slate-400 underline hover:text-slate-700"
//       >
//         Admin login
//       </a>
//     </main>
//   );
// }


"use client";

import Link from "next/link";
import { useState } from "react";
import ResultSearchForm from "@/components/ResultSearchForm";
import ResultCard from "@/components/ResultCard";
import type { StudentResult } from "@/types/result";

export default function Home() {
  const [foundResult, setFoundResult] = useState<StudentResult | null>(null);

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-xl font-medium text-slate-900">
          Greenfield High School
        </h1>
        <p className="text-sm text-slate-500">
          Online result checking portal
        </p>
      </div>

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

      <Link
        href="/admin"
        className="mt-8 text-xs text-slate-400 underline hover:text-slate-700"
      >
        Admin login
      </Link>
    </main>
  );
}