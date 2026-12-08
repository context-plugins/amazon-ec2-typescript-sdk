import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Capacity Reservation. */
export const ReservationTypeCapacityReservation = {
  Default: "default",
  CapacityBlock: "capacity-block",
} as const;
export type ReservationTypeCapacityReservation =
  | (typeof ReservationTypeCapacityReservation)[keyof typeof ReservationTypeCapacityReservation]
  | (string & {});

export const reservationTypeCapacityReservationSchema: EnumSchema<ReservationTypeCapacityReservation> =
  s.enumOf<ReservationTypeCapacityReservation>(ReservationTypeCapacityReservation);
