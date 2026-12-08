import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency in which the limitPrice amount is specified. At this time, the only supported
 * currency is USD.
 */
export const CurrencyCodeReservedInstanceLimitPrice = {
  Usd: "USD",
} as const;
export type CurrencyCodeReservedInstanceLimitPrice =
  | (typeof CurrencyCodeReservedInstanceLimitPrice)[keyof typeof CurrencyCodeReservedInstanceLimitPrice]
  | (string & {});

export const currencyCodeReservedInstanceLimitPriceSchema: EnumSchema<CurrencyCodeReservedInstanceLimitPrice> =
  s.enumOf<CurrencyCodeReservedInstanceLimitPrice>(CurrencyCodeReservedInstanceLimitPrice);
