export interface OrderSummary {
  orderId: string;
  total: number;
  status: "pending" | "paid" | "shipped";
}

const MAX_RETRIES = 3;
const TIMEOUT_MS = 8000;

export async function fetchOrder(baseUrl: string, orderId: string): Promise<OrderSummary> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(`${baseUrl}/orders/${orderId}`, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as OrderSummary;
    } catch (err) {
      lastError = err;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}
