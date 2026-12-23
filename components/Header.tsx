import Link from "next/link";

const STEPS = ["เลือกสินค้า", "สรุปยอด", "ยืนยัน"];

export default function Header({ step, title, back }: { step: 1 | 2 | 3; title: string; back?: string }) {
  return (
    <header className="rounded-b-3xl bg-berry px-4 pb-4 pt-3 text-white">
      <div className="flex min-h-12 items-center gap-2">
        {back && (
          <Link href={back} aria-label="ย้อนกลับ" className="-ml-2 grid size-12 place-items-center text-2xl">
            ‹
          </Link>
        )}
        <div>
          <p className="text-xs text-white/80">STVC New Year Treats</p>
          <h1 className="text-xl font-bold leading-tight">{title}</h1>
        </div>
      </div>
      <ol className="mt-2 grid grid-cols-3 gap-2">
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i + 1 === step ? "step" : undefined}>
            <div className={`h-1.5 rounded-full ${i < step ? "bg-gold" : "bg-white/30"}`} />
            <span className="text-[11px] text-white/90">{i + 1}. {label}</span>
          </li>
        ))}
      </ol>
    </header>
  );
}
