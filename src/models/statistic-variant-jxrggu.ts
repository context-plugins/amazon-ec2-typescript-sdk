import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic used for the disabled subscription. */
export const StatisticVariantJxrggu = {
  P50: "p50",
} as const;
export type StatisticVariantJxrggu =
  | (typeof StatisticVariantJxrggu)[keyof typeof StatisticVariantJxrggu]
  | (string & {});

export const statisticVariantJxrgguSchema: EnumSchema<StatisticVariantJxrggu> =
  s.enumOf<StatisticVariantJxrggu>(StatisticVariantJxrggu);
