import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Capacity Reservation Fleet. */
export const StateCreateCapacityReservationFleetResult = {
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
export type StateCreateCapacityReservationFleetResult =
  | (typeof StateCreateCapacityReservationFleetResult)[keyof typeof StateCreateCapacityReservationFleetResult]
  | (string & {});

export const stateCreateCapacityReservationFleetResultSchema: EnumSchema<StateCreateCapacityReservationFleetResult> =
  s.enumOf<StateCreateCapacityReservationFleetResult>(StateCreateCapacityReservationFleetResult);
