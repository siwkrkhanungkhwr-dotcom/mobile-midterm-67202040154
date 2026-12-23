import { baht, MAX_QTY, quantityError } from "@/lib/pricing";

type Props = {
  product: { id: string; name: string; detail: string; price: number };
  value: string;
  onChange: (value: string) => void;
};

export default function ProductCard({ product, value, onChange }: Props) {
  const error = quantityError(value);
  const qty = error ? 0 : Number(value || 0);
  const button = "grid size-12 shrink-0 place-items-center rounded-xl text-2xl font-bold disabled:opacity-30";

  return (
    <li className={`rounded-2xl border-2 bg-white p-3 ${error ? "border-red-600" : qty ? "border-berry" : "border-transparent"}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-bold leading-snug">{product.name}</h2>
          <p className="text-xs text-stone-500">{product.detail}</p>
          <p className="text-sm font-bold text-berry">
            {baht(product.price)}
            {qty > 0 && <span className="font-normal text-stone-600"> · รวม {baht(qty * product.price)}</span>}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button type="button" className={`${button} bg-cream`} aria-label={`ลด ${product.name}`}
            disabled={!value} onClick={() => onChange(qty > 1 ? String(qty - 1) : "")}>−</button>
          <input
            type="number" inputMode="numeric" min={1} max={MAX_QTY} placeholder="0"
            aria-label={`จำนวน ${product.name}`} aria-invalid={!!error}
            value={value} onChange={(e) => onChange(e.target.value)}
            className="h-12 w-12 rounded-xl border border-stone-300 text-center text-lg"
          />
          <button type="button" className={`${button} bg-berry text-white`} aria-label={`เพิ่ม ${product.name}`}
            disabled={qty >= MAX_QTY} onClick={() => onChange(String(qty + 1))}>+</button>
        </div>
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-red-700">⚠ {error}</p>}
    </li>
  );
}
