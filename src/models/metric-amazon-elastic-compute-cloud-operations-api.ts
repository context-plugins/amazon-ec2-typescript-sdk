import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The metric used for the network performance request. */
export const MetricAmazonElasticComputeCloudOperationsApi = {
  AggregateLatency: "aggregate-latency",
} as const;
export type MetricAmazonElasticComputeCloudOperationsApi =
  | (typeof MetricAmazonElasticComputeCloudOperationsApi)[keyof typeof MetricAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const metricAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<MetricAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<MetricAmazonElasticComputeCloudOperationsApi>(MetricAmazonElasticComputeCloudOperationsApi);
