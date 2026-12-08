import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currency of the offering. */
export const CurrencyCode = {
  Usd: "USD",
} as const;
export type CurrencyCode = (typeof CurrencyCode)[keyof typeof CurrencyCode] | (string & {});

export const currencyCodeSchema: EnumSchema<CurrencyCode> = s.enumOf<CurrencyCode>(CurrencyCode);
