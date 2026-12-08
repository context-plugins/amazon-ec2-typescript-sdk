import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic used for the network performance request. */
export const StatisticDataResponse = {
  P50: "p50",
} as const;
export type StatisticDataResponse =
  | (typeof StatisticDataResponse)[keyof typeof StatisticDataResponse]
  | (string & {});

export const statisticDataResponseSchema: EnumSchema<StatisticDataResponse> =
  s.enumOf<StatisticDataResponse>(StatisticDataResponse);
