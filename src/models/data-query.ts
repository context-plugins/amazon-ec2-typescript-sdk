import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricAmazonElasticComputeCloudOperationsApiSchema,
  type MetricAmazonElasticComputeCloudOperationsApi,
} from "./metric-amazon-elastic-compute-cloud-operations-api.js";
import {
  periodAmazonElasticComputeCloudOperationsApiSchema,
  type PeriodAmazonElasticComputeCloudOperationsApi,
} from "./period-amazon-elastic-compute-cloud-operations-api.js";
import {
  statisticAmazonElasticComputeCloudOperationsApiSchema,
  type StatisticAmazonElasticComputeCloudOperationsApi,
} from "./statistic-amazon-elastic-compute-cloud-operations-api.js";

export type DataQuery = {
  /**
   * A user-defined ID associated with a data query that's returned in the dataResponse identifying
   * the query. For example, if you set the Id to MyQuery01in the query, the dataResponse identifies
   * the query as MyQuery01.
   */
  id?: string;
  /**
   * The Region or Availability Zone that's the source for the data query. For example, us-east-1.
   */
  source?: string;
  /**
   * The Region or Availability Zone that's the target for the data query. For example, eu-north-1.
   */
  destination?: string;
  /** The metric used for the network performance request. */
  metric?: MetricAmazonElasticComputeCloudOperationsApi;
  /**
   * The metric data aggregation period, p50, between the specified startDate and endDate. For
   * example, a metric of five_minutes is the median of all the data points gathered within those
   * five minutes. p50 is the only supported metric.
   */
  statistic?: StatisticAmazonElasticComputeCloudOperationsApi;
  /** The aggregation period used for the data query. */
  period?: PeriodAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataQuerySchema: Schema<DataQuery> = s.object<DataQuery>(
  {
    id: s.optional(s.string()),
    source: s.optional(s.string()),
    destination: s.optional(s.string()),
    metric: s.optional(s.lazy(() => metricAmazonElasticComputeCloudOperationsApiSchema)),
    statistic: s.optional(s.lazy(() => statisticAmazonElasticComputeCloudOperationsApiSchema)),
    period: s.optional(s.lazy(() => periodAmazonElasticComputeCloudOperationsApiSchema)),
    _keysMap: {
      id: "Id",
      source: "Source",
      destination: "Destination",
      metric: "Metric",
      statistic: "Statistic",
      period: "Period",
    },
  },
  { additionalProperties: s.json() },
);
