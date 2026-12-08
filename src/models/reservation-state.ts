import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the capacity reservation. */
export const ReservationState = {
  Active: "active",
  Expired: "expired",
  Cancelled: "cancelled",
  Scheduled: "scheduled",
  Pending: "pending",
  Failed: "failed",
  Delayed: "delayed",
  Unsupported: "unsupported",
  PaymentPending: "payment-pending",
  PaymentFailed: "payment-failed",
  Retired: "retired",
} as const;
export type ReservationState = (typeof ReservationState)[keyof typeof ReservationState] | (string & {});

export const reservationStateSchema: EnumSchema<ReservationState> =
  s.enumOf<ReservationState>(ReservationState);
