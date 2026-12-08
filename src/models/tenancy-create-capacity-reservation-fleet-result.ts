import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the tenancy of Capacity Reservation Fleet. */
export const TenancyCreateCapacityReservationFleetResult = {
  Default: "default",
} as const;
export type TenancyCreateCapacityReservationFleetResult =
  | (typeof TenancyCreateCapacityReservationFleetResult)[keyof typeof TenancyCreateCapacityReservationFleetResult]
  | (string & {});

export const tenancyCreateCapacityReservationFleetResultSchema: EnumSchema<TenancyCreateCapacityReservationFleetResult> =
  s.enumOf<TenancyCreateCapacityReservationFleetResult>(TenancyCreateCapacityReservationFleetResult);
