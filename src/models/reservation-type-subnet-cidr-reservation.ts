import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of reservation. */
export const ReservationTypeSubnetCidrReservation = {
  Prefix: "prefix",
  Explicit: "explicit",
} as const;
export type ReservationTypeSubnetCidrReservation =
  | (typeof ReservationTypeSubnetCidrReservation)[keyof typeof ReservationTypeSubnetCidrReservation]
  | (string & {});

export const reservationTypeSubnetCidrReservationSchema: EnumSchema<ReservationTypeSubnetCidrReservation> =
  s.enumOf<ReservationTypeSubnetCidrReservation>(ReservationTypeSubnetCidrReservation);
