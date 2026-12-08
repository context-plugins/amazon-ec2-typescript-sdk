import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The aggregation setting for the application status check. When set to included, the result of
 * this check contributes to the instance-level application status. When set to excluded, the check
 * runs independently and does not affect the instance-level status.
 */
export const Aggregation = {
  Included: "included",
  Excluded: "excluded",
} as const;
export type Aggregation = (typeof Aggregation)[keyof typeof Aggregation] | (string & {});

export const aggregationSchema: EnumSchema<Aggregation> = s.enumOf<Aggregation>(Aggregation);
