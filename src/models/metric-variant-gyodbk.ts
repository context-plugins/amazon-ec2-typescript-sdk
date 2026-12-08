import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The metric used for the disabled subscription. */
export const MetricVariantGyodbk = {
  AggregateLatency: "aggregate-latency",
} as const;
export type MetricVariantGyodbk =
  | (typeof MetricVariantGyodbk)[keyof typeof MetricVariantGyodbk]
  | (string & {});

export const metricVariantGyodbkSchema: EnumSchema<MetricVariantGyodbk> =
  s.enumOf<MetricVariantGyodbk>(MetricVariantGyodbk);
