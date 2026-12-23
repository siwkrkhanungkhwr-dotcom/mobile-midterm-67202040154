"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import BottomBar from "@/components/BottomBar";
import Header from "@/components/Header";
import SummaryCard from "@/components/SummaryCard";
import { useOrder, type Customer } from "@/components/OrderContext";
import { calculate, PRODUCTS, quantityError } from "@/lib/pricing";

export default function SummaryPage() {
  const router = useRouter();
  const { state, ready, update } = useOrder();
  const [error, setError] = useState("");
  const totals = calculate(state.quantities, state.method);
  const hasInvalid = PRODUCTS.some((p) => quantityError(state.quantities[p.id] ?? ""));

  const set = (key: keyof Customer, value: string) => {
    setError("");
    update({ customer: { ...state.customer, [key]: value } });
  };

  function confirm(e: FormEvent) {
    e.preventDefault();
    const { name, phone, address } = state.customer;
    if (!name.trim()) return setError("กรุณากรอกชื่อผู้สั่ง");
    if (!/^0\d{8,9}$/.test(phone.replace(/[\s-]/g, ""))) return setError("กรุณากรอกเบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0");
    if (state.method === "delivery" && !address.trim()) return setError("กรุณากรอกที่อยู่จัดส่ง");

    const now = new Date();
    const code = `NY-${now.toISOString().slice(2, 10).replaceAll("-", "")}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
    update({
      order: { ...totals, code, method: state.method, customer: state.customer, createdAt: now.toISOString() },
      quantities: {},
    });
    router.push("/confirm");
  }

  if (!ready) return <p className="p-6 text-center">กำลังโหลด…</p>;

  if (totals.count === 0 || hasInvalid)
    return (
      <>
        <Header step={2} title="สรุปยอดและชำระเงิน" back="/" />
        <main className="space-y-4 p-6 text-center">
          <p>ยังไม่มีรายการสินค้าที่ถูกต้อง</p>
          <Link href="/" className="flex min-h-14 items-center justify-center rounded-2xl bg-berry font-bold text-white">
            กลับไปเลือกสินค้า
          </Link>
        </main>
      </>
    );

  const input = "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-3 text-base";

  return (
    <>
      <Header step={2} title="สรุปยอดและชำระเงิน" back="/" />
      <form onSubmit={confirm} noValidate className="flex flex-1 flex-col">
        <main className="space-y-4 p-4">
          <SummaryCard totals={totals} />
          <fieldset className="space-y-3">
            <legend className="mb-2 font-bold">
              ข้อมูลผู้สั่ง · {state.method === "delivery" ? "จัดส่ง" : "รับที่จุดจำหน่าย"}
            </legend>
            <label className="block text-sm">ชื่อ-สกุล
              <input className={input} autoComplete="name" value={state.customer.name} onChange={(e) => set("name", e.target.value)} />
            </label>
            <label className="block text-sm">เบอร์โทร
              <input className={input} type="tel" autoComplete="tel" value={state.customer.phone} onChange={(e) => set("phone", e.target.value)} />
            </label>
            {state.method === "delivery" && (
              <label className="block text-sm">ที่อยู่จัดส่ง
                <textarea className={input} rows={3} value={state.customer.address} onChange={(e) => set("address", e.target.value)} />
              </label>
            )}
          </fieldset>
        </main>
        <BottomBar>
          {error && <p role="alert" className="text-sm font-medium text-red-700">⚠ {error}</p>}
          <button type="submit" className="min-h-14 w-full rounded-2xl bg-berry font-bold text-white">ยืนยันคำสั่งซื้อ</button>
        </BottomBar>
      </form>
    </>
  );
}
