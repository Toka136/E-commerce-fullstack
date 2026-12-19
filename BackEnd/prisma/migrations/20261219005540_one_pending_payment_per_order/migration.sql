-- This is an empty migration.
CREATE UNIQUE INDEX "one_pending_payment_per_order"
ON "Payment" ("orderId")
WHERE status = 'PENDING';