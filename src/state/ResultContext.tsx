import React, { createContext, useContext, useState } from "react";

const ResultContext = createContext<{ seq: number[]; setSeq: (ids: number[]) => void } | null>(null);

export function ResultProvider({ children }: { children: React.ReactNode }) {
  const [seq, setSeq] = useState<number[]>([]);
  return <ResultContext.Provider value={{ seq, setSeq }}>{children}</ResultContext.Provider>;
}

export function useResultSeq() {
  const ctx = useContext(ResultContext);
  if (!ctx) throw new Error("useResultSeq must be used inside ResultProvider");
  return ctx;
}
