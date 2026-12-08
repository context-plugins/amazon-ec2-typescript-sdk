import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of end date for the capacity reservation. This indicates whether the reservation has a
 * fixed end date, is open-ended, or follows a specific termination pattern.
 */
export const ReservationEndDateType = {
  Limited: "limited",
  Unlimited: "unlimited",
} as const;
export type ReservationEndDateType =
  | (typeof ReservationEndDateType)[keyof typeof ReservationEndDateType]
  | (string & {});

export const reservationEndDateTypeSchema: EnumSchema<ReservationEndDateType> =
  s.enumOf<ReservationEndDateType>(ReservationEndDateType);
