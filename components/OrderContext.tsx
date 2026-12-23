"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Method, Quantities, Totals } from "@/lib/pricing";

export type Customer = { name: string; phone: string; address: string };
export type Order = Totals & { code: string; method: Method; customer: Customer; createdAt: string };

type State = { quantities: Quantities; method: Method; customer: Customer; order: Order | null };
const initial: State = { quantities: {}, method: "pickup", customer: { name: "", phone: "", address: "" }, order: null };
const KEY = "stvc-order";

const Ctx = createContext<{
  state: State;
  ready: boolean;
  update: (patch: Partial<State>) => void;
} | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);

  // โหลดข้อมูลเดิมกลับมาเมื่อรีเฟรชหน้า
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setState({ ...initial, ...JSON.parse(saved) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, ready]);

  const update = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }));
  return <Ctx.Provider value={{ state, ready, update }}>{children}</Ctx.Provider>;
}

export function useOrder() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOrder ต้องอยู่ภายใน OrderProvider");
  return ctx;
}
