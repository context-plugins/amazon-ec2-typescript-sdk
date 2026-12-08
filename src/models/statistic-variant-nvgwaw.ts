import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic used for the enabled subscription. */
export const StatisticVariantNvgwaw = {
  P50: "p50",
} as const;
export type StatisticVariantNvgwaw =
  | (typeof StatisticVariantNvgwaw)[keyof typeof StatisticVariantNvgwaw]
  | (string & {});

export const statisticVariantNvgwawSchema: EnumSchema<StatisticVariantNvgwaw> =
  s.enumOf<StatisticVariantNvgwaw>(StatisticVariantNvgwaw);
