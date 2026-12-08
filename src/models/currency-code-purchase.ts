import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency in which the UpfrontPrice and HourlyPrice amounts are specified. At this time, the
 * only supported currency is USD.
 */
export const CurrencyCodePurchase = {
  Usd: "USD",
} as const;
export type CurrencyCodePurchase =
  | (typeof CurrencyCodePurchase)[keyof typeof CurrencyCodePurchase]
  | (string & {});

export const currencyCodePurchaseSchema: EnumSchema<CurrencyCodePurchase> =
  s.enumOf<CurrencyCodePurchase>(CurrencyCodePurchase);
