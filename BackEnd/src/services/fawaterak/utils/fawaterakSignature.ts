// utils/fawaterakSignature.ts
import crypto from "crypto";

const getVendorKey = (): string => {
  const key = process.env.FAWATERAK_VENDOR_KEY;
  if (!key) throw new Error("FAWATERAK_VENDOR_KEY is missing");
  return key;
};

export const verifySignature = (
  stringToSign: string,
  receivedHash: unknown
): boolean => {
  if (typeof receivedHash !== "string" || !/^[a-f0-9]{64}$/i.test(receivedHash)) {
    return false;
  }

  const generated = crypto
    .createHmac("sha256", getVendorKey())
    .update(stringToSign)
    .digest();

  return crypto.timingSafeEqual(generated, Buffer.from(receivedHash, "hex"));
};