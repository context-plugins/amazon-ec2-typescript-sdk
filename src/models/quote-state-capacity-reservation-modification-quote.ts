import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the modification quote itself. Possible values are: active - The quote can still be
 * used. expired - The quote can no longer be used. A quote becomes expired at its expirationTime.
 */
export const QuoteStateCapacityReservationModificationQuote = {
  Active: "active",
  Expired: "expired",
} as const;
export type QuoteStateCapacityReservationModificationQuote =
  | (typeof QuoteStateCapacityReservationModificationQuote)[keyof typeof QuoteStateCapacityReservationModificationQuote]
  | (string & {});

export const quoteStateCapacityReservationModificationQuoteSchema: EnumSchema<QuoteStateCapacityReservationModificationQuote> =
  s.enumOf<QuoteStateCapacityReservationModificationQuote>(QuoteStateCapacityReservationModificationQuote);
