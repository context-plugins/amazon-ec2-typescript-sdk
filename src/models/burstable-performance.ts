import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether burstable performance T instance types are included, excluded, or required. For
 * more information, see Burstable performance instances. To include burstable performance instance
 * types, specify included. To require only burstable performance instance types, specify required.
 * To exclude burstable performance instance types, specify excluded. Default: excluded
 */
export const BurstablePerformance = {
  Included: "included",
  Required: "required",
  Excluded: "excluded",
} as const;
export type BurstablePerformance =
  | (typeof BurstablePerformance)[keyof typeof BurstablePerformance]
  | (string & {});

export const burstablePerformanceSchema: EnumSchema<BurstablePerformance> =
  s.enumOf<BurstablePerformance>(BurstablePerformance);
