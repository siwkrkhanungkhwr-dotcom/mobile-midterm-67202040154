// ข้อมูลสินค้าและเงื่อนไขการคิดเงิน (แก้ราคา/เงื่อนไขได้ที่ไฟล์นี้ไฟล์เดียว)
export const PRODUCTS = [
  { id: "butter-cake", name: "เค้กเนยสด", detail: "ปอนด์ละ 1 กล่อง", price: 180 },
  { id: "butter-cookie", name: "คุกกี้เนย", detail: "กระปุก 250 กรัม", price: 120 },
  { id: "brownie", name: "บราวนี่", detail: "กล่อง 9 ชิ้น", price: 150 },
  { id: "fruit-cake", name: "เค้กผลไม้", detail: "แถว 450 กรัม", price: 220 },
] as const;

export const DISCOUNT_MIN = 500; // ยอดสินค้าตั้งแต่ 500 บาท
export const DISCOUNT_RATE = 0.1; // ลด 10%
export const DEPOSIT_RATE = 0.5; // มัดจำ 50%
export const DELIVERY_FEE = 50; // ค่าจัดส่ง
export const MAX_QTY = 99;

export type Method = "pickup" | "delivery";
export type Quantities = Record<string, string>; // เก็บตามที่ผู้ใช้พิมพ์ เพื่อตรวจสอบได้

/** คืนข้อความแจ้งเตือน หรือ "" เมื่อถูกต้อง (ช่องว่าง = ไม่ได้เลือกสินค้านั้น) */
export function quantityError(raw: string): string {
  if (raw.trim() === "") return "";
  const n = Number(raw);
  if (Number.isNaN(n)) return "กรุณากรอกเป็นตัวเลข";
  if (n < 0) return "จำนวนติดลบไม่ได้";
  if (n === 0) return "จำนวนต้องมากกว่า 0";
  if (!Number.isInteger(n)) return "กรุณากรอกเป็นจำนวนเต็ม";
  if (n > MAX_QTY) return `สั่งได้ไม่เกิน ${MAX_QTY} ชิ้นต่อรายการ`;
  return "";
}

export function calculate(quantities: Quantities, method: Method) {
  const lines = PRODUCTS.flatMap((p) => {
    const raw = quantities[p.id] ?? "";
    if (raw.trim() === "" || quantityError(raw)) return [];
    const qty = Number(raw);
    return [{ id: p.id, name: p.name, price: p.price, qty, amount: qty * p.price }];
  });
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);

  // เงื่อนไขส่วนลด (คิดจากค่าสินค้า ไม่รวมค่าจัดส่ง)
  let discount = 0;
  if (subtotal >= DISCOUNT_MIN) {
    discount = Math.round(subtotal * DISCOUNT_RATE * 100) / 100;
  }
  const delivery = method === "delivery" && count > 0 ? DELIVERY_FEE : 0;
  const total = subtotal - discount + delivery;
  const deposit = Math.ceil(total * DEPOSIT_RATE); // ปัดขึ้นเป็นบาทเต็ม
  const balance = Math.round((total - deposit) * 100) / 100;

  return { lines, count, subtotal, discount, delivery, total, deposit, balance };
}

export type Totals = ReturnType<typeof calculate>;

export const baht = (n: number) =>
  `฿${n.toLocaleString("th-TH", { maximumFractionDigits: 2 })}`;
