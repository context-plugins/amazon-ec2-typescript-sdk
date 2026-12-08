import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency of the Reserved Instance. It's specified using ISO 4217 standard currency codes. At
 * this time, the only supported currency is USD.
 */
export const CurrencyCodeReservedInstances = {
  Usd: "USD",
} as const;
export type CurrencyCodeReservedInstances =
  | (typeof CurrencyCodeReservedInstances)[keyof typeof CurrencyCodeReservedInstances]
  | (string & {});

export const currencyCodeReservedInstancesSchema: EnumSchema<CurrencyCodeReservedInstances> =
  s.enumOf<CurrencyCodeReservedInstances>(CurrencyCodeReservedInstances);
