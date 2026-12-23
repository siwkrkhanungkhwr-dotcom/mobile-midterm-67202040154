"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BottomBar from "@/components/BottomBar";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { useOrder } from "@/components/OrderContext";
import { baht, calculate, DELIVERY_FEE, DISCOUNT_MIN, PRODUCTS, quantityError, type Method } from "@/lib/pricing";

const METHODS: { id: Method; label: string; note: string }[] = [
  { id: "pickup", label: "รับที่จุดจำหน่าย", note: "ไม่มีค่าใช้จ่าย" },
  { id: "delivery", label: "จัดส่ง", note: `ค่าส่ง ${baht(DELIVERY_FEE)}` },
];

export default function OrderPage() {
  const router = useRouter();
  const { state, update } = useOrder();
  const [message, setMessage] = useState("");
  const totals = calculate(state.quantities, state.method);
  const hasInvalid = PRODUCTS.some((p) => quantityError(state.quantities[p.id] ?? ""));

  function next() {
    if (hasInvalid) return setMessage("กรุณาแก้ไขจำนวนสินค้าที่ไม่ถูกต้อง");
    if (totals.count === 0) return setMessage("กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้น");
    router.push("/summary");
  }

  return (
    <>
      <Header step={1} title="เลือกสินค้า" />
      <main className="space-y-4 p-4">
        <p className="rounded-xl bg-amber-100 p-3 text-sm text-amber-900">
          🎁 ซื้อครบ {baht(DISCOUNT_MIN)} ลดทันที 10%
        </p>
        <ul className="space-y-3">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} value={state.quantities[p.id] ?? ""}
              onChange={(v) => {
                setMessage("");
                update({ quantities: { ...state.quantities, [p.id]: v } });
              }} />
          ))}
        </ul>
        <fieldset>
          <legend className="mb-2 font-bold">วิธีรับสินค้า</legend>
          <div className="grid grid-cols-2 gap-3">
            {METHODS.map((m) => (
              <label key={m.id} className={`flex min-h-16 cursor-pointer flex-col justify-center rounded-2xl border-2 bg-white p-3 has-focus-visible:outline-2 ${state.method === m.id ? "border-berry" : "border-transparent"}`}>
                <input type="radio" name="method" className="sr-only" checked={state.method === m.id}
                  onChange={() => update({ method: m.id })} />
                <span className="text-sm font-bold">{state.method === m.id ? "● " : "○ "}{m.label}</span>
                <span className="text-xs text-stone-500">{m.note}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </main>
      <BottomBar>
        {message && <p role="alert" className="text-sm font-medium text-red-700">⚠ {message}</p>}
        <div className="flex items-center justify-between gap-3">
          <div aria-live="polite">
            <p className="text-xs text-stone-500">{totals.count} ชิ้น · ยอดรวมสินค้า</p>
            <p className="text-2xl font-bold text-berry">{baht(totals.subtotal)}</p>
          </div>
          <button type="button" onClick={next} className="min-h-14 rounded-2xl bg-berry px-6 font-bold text-white">
            ดูสรุปยอด ›
          </button>
        </div>
      </BottomBar>
    </>
  );
}
