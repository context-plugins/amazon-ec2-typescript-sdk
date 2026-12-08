import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency of the Reserved Instance offering you are purchasing. It's specified using ISO 4217
 * standard currency codes. At this time, the only supported currency is USD.
 */
export const CurrencyCodeReservedInstancesOffering = {
  Usd: "USD",
} as const;
export type CurrencyCodeReservedInstancesOffering =
  | (typeof CurrencyCodeReservedInstancesOffering)[keyof typeof CurrencyCodeReservedInstancesOffering]
  | (string & {});

export const currencyCodeReservedInstancesOfferingSchema: EnumSchema<CurrencyCodeReservedInstancesOffering> =
  s.enumOf<CurrencyCodeReservedInstancesOffering>(CurrencyCodeReservedInstancesOffering);
