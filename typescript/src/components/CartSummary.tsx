import React from "react";

const FREE_SHIPPING_MIN = 500000;

export function formatVnd(amount: number): string {
  return amount.toLocaleString("vi-VN") + " ₫";
}

export function CartSummary({ subtotal }: { subtotal: number }) {
  const missing = FREE_SHIPPING_MIN - subtotal;
  return (
    <div className="cart-summary">
      <p>Tạm tính: {formatVnd(subtotal)}</p>
      {missing > 0 ? (
        <p className="hint">Mua thêm {formatVnd(missing)} để được miễn phí vận chuyển</p>
      ) : (
        <p className="hint success">Đơn hàng được miễn phí vận chuyển</p>
      )}
    </div>
  );
}
