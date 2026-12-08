import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The aggregation period used for the data query. */
export const PeriodAmazonElasticComputeCloudOperationsApi = {
  FiveMinutes: "five-minutes",
  FifteenMinutes: "fifteen-minutes",
  OneHour: "one-hour",
  ThreeHours: "three-hours",
  OneDay: "one-day",
  OneWeek: "one-week",
} as const;
export type PeriodAmazonElasticComputeCloudOperationsApi =
  | (typeof PeriodAmazonElasticComputeCloudOperationsApi)[keyof typeof PeriodAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const periodAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<PeriodAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<PeriodAmazonElasticComputeCloudOperationsApi>(PeriodAmazonElasticComputeCloudOperationsApi);
