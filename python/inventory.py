"""In-memory inventory used by the ShopFlow API."""

LOW_STOCK_THRESHOLD = 5


class OutOfStockError(Exception):
    pass


class Inventory:
    def __init__(self, stock: dict[str, int]):
        self._stock = dict(stock)

    def reserve(self, sku: str, quantity: int) -> int:
        """Reserve units of a SKU and return the units left.

        Raises OutOfStockError when there is not enough stock.
        """
        available = self._stock.get(sku, 0)
        if quantity <= 0 or available < quantity:
            raise OutOfStockError(f"not enough stock for {sku}")
        self._stock[sku] = available - quantity
        return self._stock[sku]

    def low_stock_skus(self) -> list[str]:
        """SKUs with fewer than 5 units left need restocking."""
        return [s for s, n in self._stock.items() if n < LOW_STOCK_THRESHOLD]
