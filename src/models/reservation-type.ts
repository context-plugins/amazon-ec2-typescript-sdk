import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Capacity Reservation. */
export const ReservationType = {
  Default: "default",
  CapacityBlock: "capacity-block",
} as const;
export type ReservationType = (typeof ReservationType)[keyof typeof ReservationType] | (string & {});

export const reservationTypeSchema: EnumSchema<ReservationType> = s.enumOf<ReservationType>(ReservationType);
