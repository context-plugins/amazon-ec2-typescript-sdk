import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The metric used for the subscription. */
export const Metric = {
  AggregateLatency: "aggregate-latency",
} as const;
export type Metric = (typeof Metric)[keyof typeof Metric] | (string & {});

export const metricSchema: EnumSchema<Metric> = s.enumOf<Metric>(Metric);
