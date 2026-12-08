import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tenancy of the Capacity Reservation. */
export const TenancyCapacityReservationInfo = {
  Default: "default",
  Dedicated: "dedicated",
} as const;
export type TenancyCapacityReservationInfo =
  | (typeof TenancyCapacityReservationInfo)[keyof typeof TenancyCapacityReservationInfo]
  | (string & {});

export const tenancyCapacityReservationInfoSchema: EnumSchema<TenancyCapacityReservationInfo> =
  s.enumOf<TenancyCapacityReservationInfo>(TenancyCapacityReservationInfo);
