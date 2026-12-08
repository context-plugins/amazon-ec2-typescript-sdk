import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency in which the upfrontPrice and hourlyPrice amounts are specified. At this time, the
 * only supported currency is USD.
 */
export const CurrencyCodeHostReservation = {
  Usd: "USD",
} as const;
export type CurrencyCodeHostReservation =
  | (typeof CurrencyCodeHostReservation)[keyof typeof CurrencyCodeHostReservation]
  | (string & {});

export const currencyCodeHostReservationSchema: EnumSchema<CurrencyCodeHostReservation> =
  s.enumOf<CurrencyCodeHostReservation>(CurrencyCodeHostReservation);
