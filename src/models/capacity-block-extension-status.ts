import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the Capacity Block extension. A Capacity Block extension can have one of the
 * following statuses: payment-pending - The Capacity Block extension payment is processing. If your
 * payment can't be processed within 12 hours, the Capacity Block extension is failed.
 * payment-failed - Payment for the Capacity Block extension request was not successful.
 * payment-succeeded - Payment for the Capacity Block extension request was successful. You receive
 * an invoice that reflects the one-time upfront payment. In the invoice, you can associate the paid
 * amount with the Capacity Block reservation ID.
 */
export const CapacityBlockExtensionStatus = {
  PaymentPending: "payment-pending",
  PaymentFailed: "payment-failed",
  PaymentSucceeded: "payment-succeeded",
} as const;
export type CapacityBlockExtensionStatus =
  | (typeof CapacityBlockExtensionStatus)[keyof typeof CapacityBlockExtensionStatus]
  | (string & {});

export const capacityBlockExtensionStatusSchema: EnumSchema<CapacityBlockExtensionStatus> =
  s.enumOf<CapacityBlockExtensionStatus>(CapacityBlockExtensionStatus);
