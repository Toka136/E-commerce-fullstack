/*
  Warnings:

  - The values [NEEDS_REFUND] on the enum `paymentFawaterakStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "paymentFawaterakStatus_new" AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'EXPIRED', 'REFUND_PENDING', 'REFUND_REQUESTED', 'REFUNDED', 'REFUND_FAILED');
ALTER TABLE "public"."Payment" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Payment" ALTER COLUMN "status" TYPE "paymentFawaterakStatus_new" USING ("status"::text::"paymentFawaterakStatus_new");
ALTER TYPE "paymentFawaterakStatus" RENAME TO "paymentFawaterakStatus_old";
ALTER TYPE "paymentFawaterakStatus_new" RENAME TO "paymentFawaterakStatus";
DROP TYPE "public"."paymentFawaterakStatus_old";
ALTER TABLE "Payment" ALTER COLUMN "status" SET DEFAULT 'PENDING';
COMMIT;
