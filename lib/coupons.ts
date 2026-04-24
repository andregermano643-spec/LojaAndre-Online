export type Coupon = {
  code: string;
  type: "PERCENT" | "FIXED";
  value: number;
};

export function getCoupons(): Coupon[] {
  const data = localStorage.getItem("coupons");
  return data ? JSON.parse(data) : [];
}

export function saveCoupons(coupons: Coupon[]) {
  localStorage.setItem("coupons", JSON.stringify(coupons));
}

export function addCoupon(coupon: Coupon) {
  const coupons = getCoupons();
  coupons.push(coupon);
  saveCoupons(coupons);
}

export function findCoupon(code: string) {
  const coupons = getCoupons();
  return coupons.find((c) => c.code.toUpperCase() === code.toUpperCase());
}

export function calculateDiscount(subtotal: number, coupon: Coupon | null) {
  if (!coupon) return 0;

  if (coupon.type === "PERCENT") {
    return (subtotal * coupon.value) / 100;
  }

  if (coupon.type === "FIXED") {
    return coupon.value;
  }

  return 0;
}