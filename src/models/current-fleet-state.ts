import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the Capacity Reservation Fleet. */
export const CurrentFleetState = {
  Submitted: "submitted",
  Modifying: "modifying",
  Active: "active",
  PartiallyFulfilled: "partially_fulfilled",
  Expiring: "expiring",
  Expired: "expired",
  Cancelling: "cancelling",
  Cancelled: "cancelled",
  Failed: "failed",
} as const;
export type CurrentFleetState = (typeof CurrentFleetState)[keyof typeof CurrentFleetState] | (string & {});

export const currentFleetStateSchema: EnumSchema<CurrentFleetState> =
  s.enumOf<CurrentFleetState>(CurrentFleetState);
