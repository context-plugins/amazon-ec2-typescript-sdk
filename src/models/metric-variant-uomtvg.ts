import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The metric used for the enabled subscription. */
export const MetricVariantUomtvg = {
  AggregateLatency: "aggregate-latency",
} as const;
export type MetricVariantUomtvg =
  | (typeof MetricVariantUomtvg)[keyof typeof MetricVariantUomtvg]
  | (string & {});

export const metricVariantUomtvgSchema: EnumSchema<MetricVariantUomtvg> =
  s.enumOf<MetricVariantUomtvg>(MetricVariantUomtvg);
