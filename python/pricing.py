"""Pricing rules for ShopFlow orders (amounts in VND)."""

FREE_SHIPPING_THRESHOLD = 500_000
STANDARD_SHIPPING_FEE = 30_000

COUPONS = {
    "WELCOME10": 0.10,
    "VIP20": 0.20,
}


def apply_coupon(subtotal: int, code: str | None) -> int:
    """Return the subtotal after applying a coupon code.

    Unknown or missing codes leave the subtotal unchanged.
    """
    rate = COUPONS.get((code or "").upper(), 0.0)
    return int(subtotal * (1 - rate))


def shipping_fee(subtotal_after_coupon: int) -> int:
    """Orders of 500,000 VND or more ship for free, otherwise 30,000 VND."""
    if subtotal_after_coupon >= FREE_SHIPPING_THRESHOLD:
        return 0
    return STANDARD_SHIPPING_FEE


def order_total(subtotal: int, code: str | None = None) -> int:
    discounted = apply_coupon(subtotal, code)
    return discounted + shipping_fee(discounted)
