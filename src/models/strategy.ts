import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The placement strategy. */
export const Strategy = {
  Cluster: "cluster",
  Spread: "spread",
  Partition: "partition",
  PrecisionTime: "precision-time",
} as const;
export type Strategy = (typeof Strategy)[keyof typeof Strategy] | (string & {});

export const strategySchema: EnumSchema<Strategy> = s.enumOf<Strategy>(Strategy);
