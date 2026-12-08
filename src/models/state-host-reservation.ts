import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the reservation. */
export const StateHostReservation = {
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
export type StateHostReservation =
  | (typeof StateHostReservation)[keyof typeof StateHostReservation]
  | (string & {});

export const stateHostReservationSchema: EnumSchema<StateHostReservation> =
  s.enumOf<StateHostReservation>(StateHostReservation);
