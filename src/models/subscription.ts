import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricSchema, type Metric } from "./metric.js";
import { periodSchema, type Period } from "./period.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type Subscription = {
  /**
   * The Region or Availability Zone that's the source for the subscription. For example, us-east-1.
   */
  source?: string;
  /**
   * The Region or Availability Zone that's the target for the subscription. For example, eu-west-1.
   */
  destination?: string;
  /** The metric used for the subscription. */
  metric?: Metric;
  /** The statistic used for the subscription. */
  statistic?: Statistic;
  /** The data aggregation time for the subscription. */
  period?: Period;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionSchema: Schema<Subscription> = s.object<Subscription>(
  {
    source: s.optional(s.string()),
    destination: s.optional(s.string()),
    metric: s.optional(s.lazy(() => metricSchema)),
    statistic: s.optional(s.lazy(() => statisticSchema)),
    period: s.optional(s.lazy(() => periodSchema)),
    _keysMap: {
      source: "Source",
      destination: "Destination",
      metric: "Metric",
      statistic: "Statistic",
      period: "Period",
    },
  },
  { additionalProperties: s.json() },
);
