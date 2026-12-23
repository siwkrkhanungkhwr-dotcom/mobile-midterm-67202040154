"use client";
import Link from "next/link";
import BottomBar from "@/components/BottomBar";
import Header from "@/components/Header";
import { useOrder } from "@/components/OrderContext";
import { baht } from "@/lib/pricing";

export default function ConfirmPage() {
  const { state, ready } = useOrder();
  const order = state.order;
  if (!ready) return <p className="p-6 text-center">กำลังโหลด…</p>;

  return (
    <>
      <Header step={3} title="ยืนยันคำสั่งซื้อ" />
      <main className="space-y-4 p-4 text-center">
        {!order ? (
          <p className="p-6">ยังไม่มีคำสั่งซื้อ</p>
        ) : (
          <>
            <div className="mx-auto grid size-20 place-items-center rounded-full bg-pine text-4xl text-white">✓</div>
            <p className="text-xl font-bold">รับคำสั่งจองแล้ว</p>
            <div className="rounded-2xl border-2 border-dashed border-berry bg-white p-4">
              <p className="text-xs text-stone-500">รหัสคำสั่งซื้อ</p>
              <p className="text-2xl font-bold tracking-wide text-berry">{order.code}</p>
              <p className="mt-2 inline-block rounded-full bg-amber-100 px-4 py-1 text-sm font-bold text-amber-900">
                สถานะ: รอชำระมัดจำ
              </p>
            </div>
            <dl className="space-y-2 rounded-2xl bg-white p-4 text-left text-sm">
              {[
                ["ผู้สั่ง", order.customer.name],
                ["การรับสินค้า", order.method === "delivery" ? "จัดส่ง" : "รับที่จุดจำหน่าย"],
                ...(order.method === "delivery" ? [["ที่อยู่", order.customer.address]] : []),
                ["จำนวน", `${order.count} ชิ้น`],
                ["ยอดสุทธิ", baht(order.total)],
                ["ยอดมัดจำ", baht(order.deposit)],
                ["ยอดคงเหลือ", baht(order.balance)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="shrink-0 text-stone-500">{k}</dt>
                  <dd className="min-w-0 break-words text-right font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-stone-500">โปรดบันทึกภาพหน้าจอนี้ไว้แสดงตอนรับสินค้า</p>
          </>
        )}
      </main>
      <BottomBar>
        <Link href="/" className="flex min-h-14 items-center justify-center rounded-2xl bg-berry font-bold text-white">
          สั่งซื้อใหม่
        </Link>
      </BottomBar>
    </>
  );
}
