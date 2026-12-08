import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Reserved Instance purchase. */
export const StateReservedInstances = {
  PaymentPending: "payment-pending",
  Active: "active",
  PaymentFailed: "payment-failed",
  Retired: "retired",
  Queued: "queued",
  QueuedDeleted: "queued-deleted",
} as const;
export type StateReservedInstances =
  | (typeof StateReservedInstances)[keyof typeof StateReservedInstances]
  | (string & {});

export const stateReservedInstancesSchema: EnumSchema<StateReservedInstances> =
  s.enumOf<StateReservedInstances>(StateReservedInstances);
