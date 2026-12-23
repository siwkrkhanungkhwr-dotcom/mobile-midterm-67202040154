import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, quantityError } from "../lib/pricing.ts";

test("ต่ำกว่า 500 ไม่มีส่วนลด", () => {
  const r = calculate({ "butter-cake": "2", "butter-cookie": "1" }, "pickup"); // 480
  assert.deepEqual([r.subtotal, r.discount, r.total, r.deposit, r.balance], [480, 0, 480, 240, 240]);
});
test("ถึง 500 ได้ลด 10% / ไม่ถึงไม่ได้ลด", () => {
  const over = calculate({ "butter-cookie": "3", brownie: "1" }, "pickup"); // 510
  assert.deepEqual([over.subtotal, over.discount, over.total], [510, 51, 459]);
  const under = calculate({ "fruit-cake": "1", brownie: "1", "butter-cookie": "1" }, "pickup"); // 490
  assert.equal(under.discount, 0);
});
test("จำนวนที่ไม่ถูกต้องไม่ถูกนำมาคิดเงิน", () => {
  const r = calculate({ "butter-cake": "1", "butter-cookie": "1", brownie: "-1", "fruit-cake": "0" }, "pickup");
  assert.equal(r.subtotal, 300);
});
test("จัดส่งบวกค่าส่งหลังหักส่วนลด และปัดมัดจำขึ้น", () => {
  const r = calculate({ "butter-cake": "3" }, "delivery"); // 540 - 54 + 50
  assert.deepEqual([r.total, r.deposit, r.balance], [536, 268, 268]);
  const odd = calculate({ brownie: "1", "butter-cake": "3" }, "pickup"); // 690 - 69 = 621
  assert.deepEqual([odd.total, odd.deposit, odd.balance], [621, 311, 310]);
});
test("validation จำนวน", () => {
  for (const bad of ["0", "-1", "1.5", "100", "abc"]) assert.notEqual(quantityError(bad), "");
  for (const ok of ["", "1", "99"]) assert.equal(quantityError(ok), "");
});
