"use client";

import { useCallback, useEffect, useState } from "react";
import { resultStore } from "@/lib/resultStore";
import type { StudentResult } from "@/types/result";

export function useResultStore() {
  const [results, setResults] = useState<StudentResult[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(() => {
    setResults(resultStore.getAll());
  }, []);

  useEffect(() => {
    resultStore.seedIfEmpty();
    refresh();
    setLoaded(true);
  }, [refresh]);

  const createResult = useCallback(
    (data: Omit<StudentResult, "id" | "createdAt" | "updatedAt">) => {
      const created = resultStore.create(data);
      refresh();
      return created;
    },
    [refresh]
  );

  const updateResult = useCallback(
    (id: string, data: Omit<StudentResult, "id" | "createdAt" | "updatedAt">) => {
      resultStore.update(id, data);
      refresh();
    },
    [refresh]
  );

  const deleteResult = useCallback(
    (id: string) => {
      resultStore.delete(id);
      refresh();
    },
    [refresh]
  );

  const regNumberExists = useCallback(
    (regNumber: string, excludeId?: string) => resultStore.regNumberExists(regNumber, excludeId),
    []
  );

  return { results, loaded, createResult, updateResult, deleteResult, regNumberExists };
}