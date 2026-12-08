import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The previous state of the Capacity Reservation Fleet. */
export const PreviousFleetState = {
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
export type PreviousFleetState = (typeof PreviousFleetState)[keyof typeof PreviousFleetState] | (string & {});

export const previousFleetStateSchema: EnumSchema<PreviousFleetState> =
  s.enumOf<PreviousFleetState>(PreviousFleetState);
