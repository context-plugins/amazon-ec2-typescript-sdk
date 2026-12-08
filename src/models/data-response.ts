import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricAmazonElasticComputeCloudOperationsApiSchema,
  type MetricAmazonElasticComputeCloudOperationsApi,
} from "./metric-amazon-elastic-compute-cloud-operations-api.js";
import { metricPointSchema, type MetricPoint } from "./metric-point.js";
import { periodDataResponseSchema, type PeriodDataResponse } from "./period-data-response.js";
import { statisticDataResponseSchema, type StatisticDataResponse } from "./statistic-data-response.js";

export type DataResponse = {
  /** The ID passed in the DataQuery. */
  id?: string;
  /**
   * The Region or Availability Zone that's the source for the data query. For example, us-east-1.
   */
  source?: string;
  /**
   * The Region or Availability Zone that's the destination for the data query. For example,
   * eu-west-1.
   */
  destination?: string;
  /** The metric used for the network performance request. */
  metric?: MetricAmazonElasticComputeCloudOperationsApi;
  /** The statistic used for the network performance request. */
  statistic?: StatisticDataResponse;
  /** The period used for the network performance request. */
  period?: PeriodDataResponse;
  /** A list of MetricPoint objects. */
  metricPoints?: MetricPoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataResponseSchema: Schema<DataResponse> = s.object<DataResponse>(
  {
    id: s.optional(s.string()),
    source: s.optional(s.string()),
    destination: s.optional(s.string()),
    metric: s.optional(s.lazy(() => metricAmazonElasticComputeCloudOperationsApiSchema)),
    statistic: s.optional(s.lazy(() => statisticDataResponseSchema)),
    period: s.optional(s.lazy(() => periodDataResponseSchema)),
    metricPoints: s.optional(s.array(s.lazy(() => metricPointSchema))),
    _keysMap: {
      id: "Id",
      source: "Source",
      destination: "Destination",
      metric: "Metric",
      statistic: "Statistic",
      period: "Period",
      metricPoints: "MetricPoints",
    },
  },
  { additionalProperties: s.json() },
);
