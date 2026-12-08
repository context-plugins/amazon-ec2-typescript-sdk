import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricMetricValueSchema, type MetricMetricValue } from "./metric-metric-value.js";

export type MetricValue = {
  /** The name of the metric. */
  metric?: MetricMetricValue;
  /** The numerical value of the metric for the specified statistic and time period. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricValueSchema: Schema<MetricValue> = s.object<MetricValue>(
  {
    metric: s.optional(s.lazy(() => metricMetricValueSchema)),
    value: s.optional(s.float64()),
    _keysMap: {
      metric: "Metric",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
