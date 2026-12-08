import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric data aggregation period, p50, between the specified startDate and endDate. For
 * example, a metric of five_minutes is the median of all the data points gathered within those five
 * minutes. p50 is the only supported metric.
 */
export const StatisticAmazonElasticComputeCloudOperationsApi = {
  P50: "p50",
} as const;
export type StatisticAmazonElasticComputeCloudOperationsApi =
  | (typeof StatisticAmazonElasticComputeCloudOperationsApi)[keyof typeof StatisticAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const statisticAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<StatisticAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<StatisticAmazonElasticComputeCloudOperationsApi>(StatisticAmazonElasticComputeCloudOperationsApi);
