import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance matching criteria for the Capacity Reservation Fleet. */
export const InstanceMatchCriteriaCreateCapacityReservationFleetResult = {
  Open: "open",
} as const;
export type InstanceMatchCriteriaCreateCapacityReservationFleetResult =
  | (typeof InstanceMatchCriteriaCreateCapacityReservationFleetResult)[keyof typeof InstanceMatchCriteriaCreateCapacityReservationFleetResult]
  | (string & {});

export const instanceMatchCriteriaCreateCapacityReservationFleetResultSchema: EnumSchema<InstanceMatchCriteriaCreateCapacityReservationFleetResult> =
  s.enumOf<InstanceMatchCriteriaCreateCapacityReservationFleetResult>(
    InstanceMatchCriteriaCreateCapacityReservationFleetResult,
  );
