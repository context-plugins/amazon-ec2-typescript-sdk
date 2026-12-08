import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency in which the totalUpfrontPrice and totalHourlyPrice amounts are specified. At this
 * time, the only supported currency is USD.
 */
export const CurrencyCodeVariantEbcave = {
  Usd: "USD",
} as const;
export type CurrencyCodeVariantEbcave =
  | (typeof CurrencyCodeVariantEbcave)[keyof typeof CurrencyCodeVariantEbcave]
  | (string & {});

export const currencyCodeVariantEbcaveSchema: EnumSchema<CurrencyCodeVariantEbcave> =
  s.enumOf<CurrencyCodeVariantEbcave>(CurrencyCodeVariantEbcave);
