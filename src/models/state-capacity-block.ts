import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Capacity Block. */
export const StateCapacityBlock = {
  Active: "active",
  Expired: "expired",
  Unavailable: "unavailable",
  Cancelled: "cancelled",
  Failed: "failed",
  Scheduled: "scheduled",
  PaymentPending: "payment-pending",
  PaymentFailed: "payment-failed",
} as const;
export type StateCapacityBlock = (typeof StateCapacityBlock)[keyof typeof StateCapacityBlock] | (string & {});

export const stateCapacityBlockSchema: EnumSchema<StateCapacityBlock> =
  s.enumOf<StateCapacityBlock>(StateCapacityBlock);
