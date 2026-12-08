import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option selected for this reservation. */
export const PaymentOptionHostReservation = {
  AllUpfront: "AllUpfront",
  PartialUpfront: "PartialUpfront",
  NoUpfront: "NoUpfront",
} as const;
export type PaymentOptionHostReservation =
  | (typeof PaymentOptionHostReservation)[keyof typeof PaymentOptionHostReservation]
  | (string & {});

export const paymentOptionHostReservationSchema: EnumSchema<PaymentOptionHostReservation> =
  s.enumOf<PaymentOptionHostReservation>(PaymentOptionHostReservation);
