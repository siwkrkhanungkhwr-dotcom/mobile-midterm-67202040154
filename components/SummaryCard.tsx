import { baht, DISCOUNT_MIN, type Totals } from "@/lib/pricing";

function Row({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`flex justify-between gap-3 ${className}`}>
      <span>{label}</span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </div>
  );
}

export default function SummaryCard({ totals }: { totals: Totals }) {
  const { lines, subtotal, discount, delivery, total, deposit, balance } = totals;
  return (
    <section className="space-y-3">
      <div className="space-y-1 rounded-2xl bg-white p-4">
        {lines.map((l) => (
          <Row key={l.id} label={`${l.name} × ${l.qty}`} value={baht(l.amount)} />
        ))}
        <hr className="!my-2 border-dashed border-stone-300" />
        <Row label="ยอดรวมสินค้า" value={baht(subtotal)} />
        <Row label="ส่วนลด 10%" value={discount ? `−${baht(discount)}` : baht(0)} className="text-pine" />
        {delivery > 0 && <Row label="ค่าจัดส่ง" value={baht(delivery)} />}
        <Row label="ยอดสุทธิ" value={baht(total)} className="pt-1 text-xl font-bold text-berry" />
      </div>

      {discount > 0 ? (
        <p className="rounded-xl bg-green-100 p-3 text-sm text-pine">🎉 คุณได้รับส่วนลด 10% ประหยัด {baht(discount)}</p>
      ) : (
        <p className="rounded-xl bg-amber-100 p-3 text-sm text-amber-900">
          ซื้อเพิ่มอีก {baht(DISCOUNT_MIN - subtotal)} เพื่อรับส่วนลด 10%
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-berry p-3 text-white">
          <p className="text-xs">มัดจำ 50% (ชำระตอนนี้)</p>
          <p className="text-2xl font-bold">{baht(deposit)}</p>
        </div>
        <div className="rounded-2xl border-2 border-berry bg-white p-3 text-berry">
          <p className="text-xs">ยอดคงเหลือ (ตอนรับของ)</p>
          <p className="text-2xl font-bold">{baht(balance)}</p>
        </div>
      </div>
    </section>
  );
}
