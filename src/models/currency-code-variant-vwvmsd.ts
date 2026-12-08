import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency in which the totalUpfrontPrice, LimitPrice, and totalHourlyPrice amounts are
 * specified. At this time, the only supported currency is USD.
 */
export const CurrencyCodeVariantVwvmsd = {
  Usd: "USD",
} as const;
export type CurrencyCodeVariantVwvmsd =
  | (typeof CurrencyCodeVariantVwvmsd)[keyof typeof CurrencyCodeVariantVwvmsd]
  | (string & {});

export const currencyCodeVariantVwvmsdSchema: EnumSchema<CurrencyCodeVariantVwvmsd> =
  s.enumOf<CurrencyCodeVariantVwvmsd>(CurrencyCodeVariantVwvmsd);
