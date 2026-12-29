package shopflow.payment;

import java.time.Duration;
import java.time.Instant;

public class PaymentService {
    private static final int MAX_PAYMENT_ATTEMPTS = 3;
    private static final Duration REFUND_WINDOW = Duration.ofDays(14);

    public boolean canRetryPayment(int attemptsSoFar) {
        return attemptsSoFar < MAX_PAYMENT_ATTEMPTS;
    }

    public boolean canRefund(Instant paidAt, Instant now) {
        return Duration.between(paidAt, now).compareTo(REFUND_WINDOW) <= 0;
    }

    public long refundAmount(long paidAmount, boolean shippingAlreadyUsed, long shippingFee) {
        return shippingAlreadyUsed ? paidAmount - shippingFee : paidAmount;
    }
}
